export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  description: string;
  url?: string;
  pdf?: string;
  bibtex: string;
}

export interface BlogPost {
  title: string;
  date: string;
  summary: string;
  slug: string;
  link: string;
  sources?: { title: string; authors: string; url: string; locator: string; report?: boolean }[];
  figure?: "parity" | "slope" | "descent" | "reflection" | "direction" | "sgd" | "adaptive" | "newton" | "muon" | "attention" | "autoregressive" | "vae" | "transport" | "diffusion" | "flow" | "bellman" | "policy"
    | "axes" | "means" | "xor" | "chain" | "projected" | "td"
    | "sketch" | "hutch" | "budget" | "turbo" | "projector" | "leverage";
}

export interface Project {
  title: string;
  category: string;
  description: string;
  link: string;
  repository?: string;
  repositoryLabel?: string;
  hasRecording?: boolean;
  status: string;
  contribution: string;
  evidence: string;
  skills: string[];
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  gpa: string;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface Teaching {
  course: string;
  role: string;
  institution: string;
  period: string;
  description: string;
}

export interface PhotographyItem {
  title: string;
  image: string;
  thumbnail: string;
  location: string;
  date: string;
  description: string;
  category?: "places" | "portraits";
  artPortrait?: boolean;
  modelNickname?: string;
  alt?: string;
  featured?: boolean;
  overlayLabel?: string;
  objectPosition?: string;
}

export const resumeData = {
  name: "Ztang Yit Xiaang (Yixin Chen 陳奕昕)",
  title: "Ztang Yit Xiaang",
  subtitle: "Yixin Chen 溫州人陳奕昕",
  kicker: "Data Science · Optimization · Scientific Computing",
  cultureMark: "甌越 · 溫州話 · Language Technology",
  bio: "Data Science student at the University of Minnesota interested in machine learning, optimization, scientific computing, and language technology.",
  avatar: "/profile.jpg",
  email: "chen9176@umn.edu",
  location: "Minneapolis, MN, USA",
  employer: "University of Minnesota Twin Cities",
  resumeUrl: "/files/cv.pdf",
  status: "Researching randomized algorithms & numerical optimization",
  socials: {
    github: "https://github.com/Ztang-Yit-Xiaang",
    googlescholar: "https://scholar.google.com/citations?user=Ep2YrFYAAAAJ&hl=en",
    instagram: "https://instagram.com/ztang_yit_xiaang",
    linkedin: "https://linkedin.com/in/yixin-chen-05a980328",
  },
  education: [
    {
      institution: "University of Minnesota – Twin Cities",
      location: "Minneapolis, MN, USA",
      degree: "B.S. in Data Science, Minor in Mathematics",
      period: "Sep 2024 – Present",
      gpa: "GPA: 4.0 / 4.0",
    },
    {
      institution: "Hefei University of Technology",
      location: "Hefei, Anhui, China",
      degree: "B.Eng. in Vehicle Engineering (Transferred out)",
      period: "Sep 2020 – Jan 2024",
      gpa: "GPA: 3.75 / 4.3",
    },
  ],
  experience: [
    {
      role: "Research Assistant — Randomized Algorithms and Scalable Linear Algebra",
      organization: "University of Minnesota (Supervisor: Swati Padmanabhan)",
      period: "Summer 2026 – Present",
      bullets: [
        "Studying randomized sketching and sampling methods for large-scale linear algebra and machine learning.",
        "Analyzing theoretical guarantees for regression, low-rank approximation, and norm preservation using probabilistic bounds.",
        "Implementing sketch-based algorithms in Python to evaluate accuracy-efficiency trade-offs on high-dimensional datasets.",
      ],
    },
    {
      role: "Research Assistant — Torch-OSQP Translation for PyGRANSO",
      organization: "University of Minnesota (Supervisor: Ju Sun)",
      period: "Summer 2026 – Present",
      bullets: [
        "Translating the OSQP C solver into PyTorch line by line for PyGRANSO QP subproblems, including its sparse LDL factorization and AMD ordering.",
        "I compare double-precision runs with pinned C code. The symposium poster reports bitwise CPU agreement on the tested cases and some mismatches after GPU matrix updates.",
        "Measuring where a GPU helps: about 0.4 of the C solve time on independent blocks with reused structure, and slower than C on new structures and sequential problems.",
      ],
    },
    {
      role: "Independent Study — Sketching & Sampling Algorithms",
      organization: "University of Minnesota (Supervisor: Swati Padmanabhan)",
      period: "Jan 2026 – May 2026",
      bullets: [
        "Studied randomized sketching, sampling, and trace-estimation methods for scalable linear algebra.",
        "Implemented baseline algorithms and experiments for regression, low-rank approximation, and matrix statistics.",
      ],
    },
    {
      role: "Undergraduate Research Intern",
      organization: "The Chinese University of Hong Kong (Supervisor: Hongliang Ren)",
      period: "Jun 2025 – Aug 2025",
      bullets: [
        "Implemented reverse computation on a multi-head neural network for magnetically induced metamorphic materials (MIMMS).",
        "Visualized soft linear MIMMS shape and position tracking through annular magnetic sensor arrays.",
        "Designed AnySkin visualization for distributed tactile force detection.",
      ],
    },
    {
      role: "Undergraduate Research Assistant",
      organization: "University of Minnesota (Supervisor: Shancong Mou)",
      period: "Dec 2024 – Sep 2025",
      bullets: [
        "Performed high-fidelity thermal-fluid simulations of HVAC heat exchangers using ANSYS Fluent.",
        "Developed regression-based predictive models in Python for thermal-fluid simulation studies.",
      ],
    },
    {
      role: "Undergraduate Research Assistant",
      organization: "Hefei University of Technology (Supervisor: Bofu Wu)",
      period: "Apr 2023 – Jan 2024",
      bullets: [
        "Led design of an intelligent recycling bin with LabVIEW-based human-computer interaction.",
        "Designed external shell via AutoCAD and implemented control logic and homing functions.",
      ],
    },
    {
      role: "Undergraduate Research Assistant (Independent)",
      organization: "Hefei University of Technology (Supervisor: Yang Xu)",
      period: "Sep 2022 – Nov 2023",
      bullets: [
        "Modeled structural components in Autodesk Inventor and optimized designs using ANSYS finite-element simulations.",
        "Built LabVIEW interface for automated data acquisition and visualization.",
      ],
    },
    {
      role: "Undergraduate Research Assistant (Team Leader)",
      organization: "Hefei University of Technology (Supervisor: Junzhao Jiang)",
      period: "May 2021 – Apr 2022",
      bullets: [
        "Developed multimodal fusion algorithms using OpenCV, PyTorch, and MMDetection on Linux.",
        "Built experimental radar-camera calibration setups using CATIA V5.",
      ],
    },
  ],
  projects: [
    {
        "title": "Torch-OSQP for PyGRANSO",
        "category": "Optimization",
        "description": "A PyTorch translation of OSQP for PyGRANSO, checked against a fixed version of the C solver.",
        "link": "/portfolio/osqp-method-in-torch",
        "repository": "https://github.com/Ztang-Yit-Xiaang/PyGRANSO",
        "status": "Active research",
        "contribution": "Line-by-line translation including sparse LDL and AMD ordering, byte-for-byte validation against C, and GPU timing with Ju Sun.",
        "evidence": "The poster reports bitwise agreement on the CPU tests. GPU matrix updates and end-to-end timings have separate limitations.",
        "skills": [
            "Python",
            "PyTorch",
            "Numerical optimization",
            "CUDA"
        ]
    },
    {
        "title": "Context-aware travel planner",
        "category": "Applied systems",
        "description": "Repair a multi-day trip when conditions change, keeping user commitments, route feasibility, and an explanation of each edit visible.",
        "link": "/portfolio/context-aware-travel-itinerary-optimization",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/context-aware-travel-itinerary-optimization",
        "status": "Research prototype",
        "contribution": "I model route constraints and build the draft, preview and acceptance flow for multi-day changes.",
        "evidence": "The public prototype checks route evidence and records accepted revisions. The map shown here is an archived example.",
        "skills": [
            "Python",
            "Gurobi",
            "FastAPI",
            "Leaflet"
        ]
    },
    {
        "title": "Adaptive Hutch++ trace estimation",
        "category": "Randomized algorithms",
        "description": "Estimate large-matrix statistics with a fixed budget of matrix–vector queries, adapting how much work goes into a low-rank approximation.",
        "link": "/portfolio/matrix-vector-trace-estimation",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation",
        "status": "Active research",
        "contribution": "Adaptive allocation variants, query accounting, and synthetic and real-data experiments.",
        "evidence": "The research report adds a conditional average-case result. A pilot still costs queries and can make the estimate worse.",
        "skills": [
            "NumPy",
            "SciPy",
            "Randomized linear algebra",
            "Experiment design"
        ]
    },
    {
        "title": "Collision Gradient Descent",
        "link": "/portfolio/collision-gradient-descent",
        "category": "Optimization",
        "status": "Course research",
        "repository": "https://github.com/Ztang-Yit-Xiaang/Collision-Gradient-Descent",
        "description": "What happens if an optimizer reflects its momentum when it keeps climbing? Try one step on a quadratic.",
        "contribution": "I built reflection and contact experiments, compared them with momentum and restart controls, and logged the cost of each intervention.",
        "evidence": "Synthetic landscapes and separate small-model baselines. The terrain collision model has yet to be tested in neural network training.",
        "skills": [
            "Python",
            "NumPy",
            "Momentum",
            "AdamW"
        ]
    },
    {
        "title": "agy-subagent",
        "link": "/portfolio/agy-subagent",
        "category": "Applied systems",
        "status": "Developer tool",
        "repository": "https://github.com/Ztang-Yit-Xiaang/agy-subagent",
        "description": "A small team of coding agents passes a task from a written acceptance test to implementation and independent review.",
        "contribution": "I split planning, implementation and review across roles with separate contexts and a shared record of the work.",
        "evidence": "The example here is a local exercise. It shows what a reviewer can catch without calling a model or executing a job.",
        "skills": [
            "Claude Code",
            "Codex",
            "Gemini",
            "Playwright"
        ]
    },
    {
        "title": "Multi-Task Optimizer",
        "category": "Optimization",
        "description": "Designing controlled comparisons of methods that balance competing learning tasks, including an extension to language-model unlearning.",
        "link": "/portfolio/multi-task-optimizer",
        "status": "Reproduction planning",
        "contribution": "Repository review and a protocol-aligned reproduction plan across four benchmark datasets.",
        "evidence": "Experiment design is documented; benchmark results from this reproduction plan are not yet established.",
        "skills": [
            "PyTorch",
            "Multi-task learning",
            "Reproducibility",
            "SLURM"
        ],
        "repositoryLabel": "Collaborator repository · private"
    },
    {
        "title": "Leverage-score sampling & sketching",
        "category": "Randomized algorithms",
        "description": "Explore how carefully chosen matrix rows can preserve useful structure while reducing the size of a linear-algebra problem.",
        "link": "/portfolio/randomized-sketching",
        "repository": "https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation/blob/main/notebooks/leverage_score_algorithms.ipynb",
        "status": "Research notebooks",
        "contribution": "Sampling implementations and theoretical study with Swati Padmanabhan.",
        "evidence": "The public notebook compares four row samplers and shows how closely each sketch preserves the Gram matrix.",
        "skills": [
            "Python",
            "NumPy",
            "Sampling",
            "Numerical linear algebra"
        ],
        "repositoryLabel": "Leverage-score notebook"
    },
    {
        "title": "Wenzhounese & Rui’anese input tools",
        "category": "Applied systems",
        "description": "Make underrepresented Southern Wu varieties easier to type through phonetic schemas and dialect dictionaries for the Rime input engine.",
        "link": "/portfolio/wenzhounese-input-method",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/Ruianese_Typing_Method",
        "status": "Public software",
        "contribution": "I built phonetic mappings and Rime schemas, with a review step between recognizing IPA and generating keyboard entries.",
        "evidence": "Public Rime configuration and dictionary repositories.",
        "skills": [
            "Rime",
            "YAML",
            "Language technology",
            "Dictionary design"
        ]
    },
    {
        "title": "Magnetic sensing & pose reconstruction",
        "category": "Scientific computing",
        "description": "From magnetic sensor readings to field visualization and inverse reconstruction of flexible magnetic structures.",
        "link": "/portfolio/magnetic-pose-estimation",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/NeuroMagIK-Reverse-Neural-Modeling-3D-Magnetic-Pose-Reconstruction",
        "status": "Research internship",
        "contribution": "Inverse neural modeling, sensing experiments, data acquisition, calibration support, and field visualization during CUHK SURP 2025.",
        "evidence": "One research project documented by source code, a report, and experimental visuals. Sensor layouts refer to distinct recorded setups.",
        "skills": [
            "Python",
            "Inverse problems",
            "PyQt",
            "Magnetic sensing",
            "Soft robotics"
        ]
    },
    {
        "title": "Sparse PCA for gene expression",
        "category": "Machine learning",
        "description": "Compare compact but dense representations with sparse components that make high-dimensional gene-expression data easier to inspect.",
        "link": "/portfolio/sparse-pca-gene-expression",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/Sparse-PCA-for-Gene-Expression-Analysis",
        "status": "Course project",
        "contribution": "Preprocessing, dimensionality-reduction experiments, and reconstruction–sparsity comparisons.",
        "evidence": "Public analysis code and visualizations; exploratory analysis, not a clinical predictor.",
        "skills": [
            "scikit-learn",
            "Pandas",
            "PCA",
            "Statistical modeling"
        ]
    },
    {
        "title": "Attention & transfer in facial expression recognition",
        "category": "Machine learning",
        "description": "Compare recognition models and inspect where they look, using facial-expression classification to study representation transfer.",
        "link": "/portfolio/facial-expression-recognition",
        "repository": "https://github.com/RohitPoduval1/csci5527-project",
        "status": "Team course project",
        "contribution": "Team study of representation transfer, model comparisons, and visual explanations.",
        "evidence": "Shared FER2013 project code; proposed attention improvements are not presented as verified gains.",
        "skills": [
            "PyTorch",
            "Computer vision",
            "Transfer learning",
            "Model evaluation"
        ],
        "repositoryLabel": "Team repository"
    },
    {
        "title": "PDEBench-Lang",
        "category": "Machine learning",
        "description": "Test whether a model can recognize the same physical equation when its symbolic representation changes.",
        "link": "/portfolio/pdebench-lang",
        "repository": "https://github.com/RaghavKrishn/Nlp-group-final-project",
        "status": "Team course project",
        "contribution": "Cross-dialect evaluation and benchmarking for the Token Efforts team.",
        "evidence": "Public project documents explicitly attribute my evaluation role.",
        "skills": [
            "NLP",
            "BART / T5",
            "Symbolic reasoning",
            "Benchmarking"
        ],
        "repositoryLabel": "Team repository"
    },
    {
        "title": "Particle–obstacle collisions",
        "category": "Scientific computing",
        "description": "An interactive adaptation of a Processing particle system: gravity, collision normals, reflection, and damped bounces.",
        "link": "/portfolio/particle-obstacle-collision",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/Particle-Obstacle-Collision-Animation-SimulationProjects",
        "status": "Course project · browser adaptation",
        "contribution": "Original Processing coursework and a source-based browser adaptation with a movable obstacle.",
        "evidence": "The playground uses fixed-step dynamics and editable obstacles. Its recordings show the browser adaptation; original-runtime parity is not established.",
        "skills": [
            "Processing",
            "Java",
            "Collision detection",
            "Canvas"
        ]
    },
    {
        "title": "MathProof Skill",
        "category": "Applied systems",
        "description": "Trace a proof to its first unsupported step. Check the assumptions, track symbols and distinguish evidence from a verified claim.",
        "link": "/portfolio/mathproof-skill",
        "repository": "https://github.com/Ztang-Yit-Xiaang/mathproof-skill",
        "status": "Experimental software",
        "contribution": "I built the proof audit protocol and worked examples, then added a research ledger and checks for assumptions and notation.",
        "evidence": "The repository includes Lean checks, counterexample certificates and experimental investigation tools. This preview runs a worked example locally.",
        "skills": [
            "Lean 4",
            "Mathlib",
            "Proof auditing",
            "Agent skills"
        ]
    },
    {
        "title": "DWTS fan-vote reconstruction",
        "category": "Statistical modeling",
        "description": "Study how observed judge scores and eliminations constrain unobserved fan preferences, then compare elimination mechanisms.",
        "link": "/portfolio/dwts-vote-reconstruction",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/DWTS_Fan_Vote_Reconstruction_and_Elimination_System",
        "status": "Team modeling project",
        "contribution": "Team project hosted in my repository; individual modeling responsibilities are not established by the public attribution.",
        "evidence": "Notebooks, data, and original report figures are available. Reconstructed fan votes remain latent estimates, not observed ground truth.",
        "skills": [
            "Python",
            "Latent-variable models",
            "Mechanism comparison",
            "Jupyter"
        ]
    },
    {
        "title": "Vital Lens",
        "category": "Applied systems",
        "description": "An Expo app prototype for reviewing editable activity and meal drafts alongside a personal journal and daily context.",
        "link": "/portfolio/vital-lens",
        "hasRecording": true,
        "repository": "https://github.com/Ztang-Yit-Xiaang/Weight-Control-and-Body-Training",
        "status": "App prototype",
        "contribution": "App implementation, editable logging workflows, and backend integration code.",
        "evidence": "Source includes Expo screens and API routes. This review does not establish a deployed service, recognition accuracy, or health measurement.",
        "skills": [
            "Expo",
            "React Native",
            "TypeScript",
            "Editable workflows"
        ]
    }
] as Project[],
  publications: [
    {
        "id": "milp-asrs",
        "title": "An automated storage and retrieval system optimization with MILP methods",
        "authors": "Yixin Chen, Boning Fan, Jiaming Li, Jianfeng Lin, Mengmeng Lin",
        "venue": "Proceedings of SPIE, CISAI 2022, vol. 12566 (published 2023)",
        "year": "2023",
        "description": "Mixed-integer linear programming for AGV transport sequencing in automated storage and retrieval systems.",
        "url": "https://doi.org/10.1117/12.2667780",
        "pdf": "/files/125662V.pdf",
        "bibtex": "@inproceedings{chen2023asrs,\n  title={An automated storage and retrieval system optimization with MILP methods},\n  author={Chen, Yixin and Fan, Boning and Li, Jiaming and Lin, Jianfeng and Lin, Mengmeng},\n  booktitle={Proceedings of SPIE},\n  volume={12566},\n  pages={125662V},\n  year={2023},\n  doi={10.1117/12.2667780}\n}"
    },
    {
        "id": "zinc-nanomaterials",
        "title": "Application of nanomaterials for improving zinc-ion batteries performance",
        "authors": "Yixin Chen",
        "venue": "Journal of Physics: Conference Series, 2798, 012004",
        "year": "2024",
        "description": "Review of nanomaterial approaches to improving zinc-ion battery performance.",
        "url": "https://doi.org/10.1088/1742-6596/2798/1/012004",
        "pdf": "/files/Chen_2024_J._Phys.__Conf._Ser._2798_012004.pdf",
        "bibtex": "@article{chen2024zinc,\n  title={Application of nanomaterials for improving zinc-ion batteries performance},\n  author={Chen, Yixin},\n  journal={Journal of Physics: Conference Series},\n  volume={2798},\n  pages={012004},\n  year={2024},\n  doi={10.1088/1742-6596/2798/1/012004}\n}"
    },
    {
        "id": "mimms-magnetic",
        "title": "Towards Tactile Intelligence: Inverse Neural Modeling and Magnetic Field Sensing for MIMMS",
        "authors": "Yixin Chen",
        "venue": "CUHK SURP project report / poster (not a peer-reviewed publication)",
        "year": "2025",
        "description": "Inverse neural modeling, magnetic-field sensing, and tactile reconstruction from the CUHK research internship.",
        "pdf": "/files/1155255040-Yixin Chen-Towards Tactile Intelligence_Inverse Neural Modeling and Magnetic Field Sensing for MIMMS.pdf",
        "bibtex": "@misc{chen2025mimms,\n  title={Towards Tactile Intelligence: Inverse Neural Modeling and Magnetic Field Sensing for MIMMS},\n  author={Chen, Yixin},\n  howpublished={CUHK SURP project report and poster},\n  year={2025}\n}"
    }
] as Publication[],
  teaching: [
    {
      course: "CSCI 2081: Introduction to Software Development",
      role: "Teaching Assistant",
      institution: "University of Minnesota Twin Cities",
      period: "Fall 2026",
      description: "Supporting Java object-oriented design, data structures, and programming labs.",
    },
    {
      course: "CSCI 2081: Introduction to Software Development",
      role: "Teaching Assistant",
      institution: "University of Minnesota Twin Cities",
      period: "Spring 2026",
      description: "Guided weekly discussion labs in Walter Library, graded programming assignments, and helped students design and debug Java-based algorithms.",
    },
    {
      course: "CSCI 2081: Introduction to Software Development",
      role: "Teaching Assistant",
      institution: "University of Minnesota Twin Cities",
      period: "Fall 2025",
      description: "Led weekly discussion labs, held office hours for debugging, and graded programming assignments on Java and data structures.",
    },
  ],
  blog: [
    {
        "title": "How can 1 and 49 both estimate 25?",
        "summary": "Drop 3 and 4 into two counters. Replay signed collisions and find the term that averages away.",
        "date": "Dec 13, 2026",
        "slug": "countsketch-collision",
        "link": "/blog/countsketch-collision",
        "figure": "sketch",
        "sources": [
          {
            "title": "Feature Hashing for Large Scale Multitask Learning",
            "authors": "Kilian Weinberger, Anirban Dasgupta, Josh Attenberg, John Langford, Alex Smola",
            "url": "https://arxiv.org/pdf/0902.2206v5#page=2",
            "locator": "2010 · v5 · Lemma 2"
          },
          {
            "title": "Finding Frequent Items in Data Streams",
            "authors": "Moses Charikar, Kevin Chen, Martin Farach-Colton",
            "url": "https://www.cs.princeton.edu/courses/archive/spr04/cos598B/bib/CharikarCF.pdf#page=4",
            "locator": "2002 · §3 · Count Sketch"
          }
        ]
    },
    {
        "title": "Where did the other nine go?",
        "summary": "One matrix, two possible signs. Isolate a direction and watch the variance fall from 64 to 1.",
        "date": "Dec 13, 2026",
        "slug": "hutch-plus-plus-trace",
        "link": "/blog/hutch-plus-plus-trace",
        "figure": "hutch",
        "sources": [
          {
            "title": "Hutch++: Optimal Stochastic Trace Estimation",
            "authors": "Raphael A. Meyer, Cameron Musco, Christopher Musco, David P. Woodruff",
            "url": "https://arxiv.org/pdf/2010.09649v5#page=2",
            "locator": "2021 · v5 · Algorithm 1, Lemma 3, Theorem 1"
          }
        ]
    },
    {
        "title": "What is one more column worth?",
        "summary": "Spend 60 matrix–vector products. Compare a break-even calculation with our recorded Hutch++ results.",
        "date": "Sep 29, 2026",
        "slug": "adaptive-hutchpp-query-budget",
        "link": "/blog/adaptive-hutchpp-query-budget",
        "figure": "budget",
        "sources": [
          {
            "title": "Adaptive Hutch++: Query Allocation and the Cost of Checking",
            "authors": "Yit Xiaang Ztang",
            "url": "https://github.com/Ztang-Yit-Xiaang/Matrix-vector_queries_estimation/blob/main/reports/latex/adaptive_hutchpp_20261022_v5_average_case/main.tex",
            "locator": "2026 · v5 · §§1–2",
            "report": true
          }
        ]
    },
    {
        "title": "TurboQuant and the missing inner product",
        "summary": "Keep the reconstruction fixed. Turn the query until its error disappears, then derive the one-bit correction.",
        "date": "Dec 13, 2026",
        "slug": "turboquant-inner-product",
        "link": "/blog/turboquant-inner-product",
        "figure": "turbo",
        "sources": [
          {
            "title": "TurboQuant: Online Vector Quantization with Near-optimal Distortion Rate",
            "authors": "Amir Zandieh, Majid Daliri, Majid Hadian, Vahab Mirrokni",
            "url": "https://arxiv.org/pdf/2504.19874v1#page=12",
            "locator": "2025 · v1 · Definition 1, Lemma 4, Algorithm 2"
          },
          {
            "title": "QJL: 1-Bit Quantized JL Transform for KV Cache Quantization with Zero Overhead",
            "authors": "Amir Zandieh, Majid Daliri, Insu Han",
            "url": "https://arxiv.org/pdf/2406.03482v2#page=5",
            "locator": "2024 · v2 · Lemma 3.2"
          }
        ]
    },
    {
        "title": "What does a projector throw away?",
        "summary": "Split (3, 2) into two perpendicular pieces and recover the formula for a whole subspace.",
        "date": "Dec 13, 2026",
        "slug": "projection-and-residual",
        "link": "/blog/projection-and-residual",
        "figure": "projector"
    },
    {
        "title": "Can the shortest row matter most?",
        "summary": "Shrink one row without changing its leverage. See what breaks when you delete it.",
        "date": "Dec 13, 2026",
        "slug": "leverage-score-row",
        "link": "/blog/leverage-score-row",
        "figure": "leverage"
    },
    {
        "title": "Which axis keeps the labels apart?",
        "summary": "Rotate a line through eight points. Watch PCA and Fisher’s criterion pick perpendicular directions.",
        "date": "Dec 13, 2026",
        "slug": "pca-or-lda",
        "link": "/blog/pca-or-lda",
        "figure": "axes"
    },
    {
        "title": "One dataset, two K-means answers",
        "summary": "Move one initial center. A single tie changes which group keeps the middle pair.",
        "date": "Dec 13, 2026",
        "slug": "k-means-two-starts",
        "link": "/blog/k-means-two-starts",
        "figure": "means"
    },
    {
        "title": "Two bends for XOR",
        "summary": "Fold four corners onto a line and build a peak with two ReLU units.",
        "date": "Dec 13, 2026",
        "slug": "xor-with-two-relus",
        "link": "/blog/xor-with-two-relus",
        "figure": "xor"
    },
    {
        "title": "What survives a closed ReLU?",
        "summary": "Trace one weight through a prediction and a penalty. Only one path crosses the gate.",
        "date": "Dec 13, 2026",
        "slug": "relu-gradient-two-paths",
        "link": "/blog/relu-gradient-two-paths",
        "figure": "chain"
    },
    {
        "title": "The minimum has slope −1",
        "summary": "Take a step past the boundary. Projection and a KKT multiplier explain why the next step stops.",
        "date": "Dec 13, 2026",
        "slug": "projected-gradient-at-the-boundary",
        "link": "/blog/projected-gradient-at-the-boundary",
        "figure": "projected"
    },
    {
        "title": "How soon can A learn from B?",
        "summary": "Replay one episode. Compare the full return with a one-step TD target as B’s estimate changes.",
        "date": "Dec 13, 2026",
        "slug": "monte-carlo-or-td",
        "link": "/blog/monte-carlo-or-td",
        "figure": "td"
    },
    {
        "title": "Why follow the negative gradient?",
        "summary": "Rotate a unit arrow. Prove which direction decreases the linear model fastest and see how the norm changes the answer.",
        "date": "Dec 13, 2026",
        "slug": "why-negative-gradient",
        "link": "/blog/why-negative-gradient",
        "figure": "direction"
    },
    {
        "title": "How far should a gradient step go?",
        "summary": "Follow a quadratic through four updates. Find the exact boundary between overshooting and diverging.",
        "date": "Dec 13, 2026",
        "slug": "gradient-descent-step-size",
        "link": "/blog/gradient-descent-step-size",
        "figure": "descent"
    },
    {
        "title": "What does curvature buy us?",
        "summary": "Compare gradient descent, Newton, damping and BFGS on a valley with two very different curvatures.",
        "date": "Dec 13, 2026",
        "slug": "newton-and-quasi-newton",
        "link": "/blog/newton-and-quasi-newton",
        "figure": "newton"
    },
    {
        "title": "What does SGD actually estimate?",
        "summary": "Eight data points, one noisy gradient. Compare a mini-batch with the population, then add momentum.",
        "date": "Dec 13, 2026",
        "slug": "sgd-and-momentum",
        "link": "/blog/sgd-and-momentum",
        "figure": "sgd"
    },
    {
        "title": "Which gradients does Adam remember?",
        "summary": "Replay a sudden gradient spike through AdaGrad, RMSProp, Adam and AdamW. Check the first update by hand.",
        "date": "Dec 13, 2026",
        "slug": "adagrad-rmsprop-adam",
        "link": "/blog/adagrad-rmsprop-adam",
        "figure": "adaptive"
    },
    {
        "title": "Muon sees a matrix",
        "summary": "Send a circle through a momentum matrix. Follow its singular values through a Newton–Schulz iteration.",
        "date": "Dec 13, 2026",
        "slug": "muon-matrix-momentum",
        "link": "/blog/muon-matrix-momentum",
        "figure": "muon"
    },
    {
        "title": "Can a downhill step increase the loss?",
        "summary": "Reflect a velocity vector, keep its length, and test the loss at the landing point.",
        "date": "Dec 13, 2026",
        "slug": "momentum-reflection",
        "link": "/blog/momentum-reflection",
        "figure": "reflection"
    },
    {
        "title": "Attention is a weighted sum",
        "summary": "Change one query and watch three keys compete. Reconstruct the output from the values, one contribution at a time.",
        "date": "Dec 13, 2026",
        "slug": "attention-as-a-weighted-sum",
        "link": "/blog/attention-as-a-weighted-sum",
        "figure": "attention"
    },
    {
        "title": "One token at a time",
        "summary": "Factor a sequence, draw its causal mask and see what a Transformer can reuse during decoding.",
        "date": "Dec 13, 2026",
        "slug": "autoregressive-transformers",
        "link": "/blog/autoregressive-transformers",
        "figure": "autoregressive"
    },
    {
        "title": "Diffusion and flow matching on the same path",
        "summary": "One noisy number and two possible origins. Derive the score, the denoiser and the velocity, then test two ways to take the next step.",
        "date": "Dec 13, 2026",
        "slug": "diffusion-and-flow-matching",
        "link": "/blog/diffusion-and-flow-matching",
        "figure": "transport"
    },
    {
        "title": "DDPM, DDIM and the reverse clock",
        "summary": "Derive the reverse Gaussian, change the sampler and connect a discrete noise schedule to a probability flow ODE.",
        "date": "Dec 13, 2026",
        "slug": "diffusion-from-noise",
        "link": "/blog/diffusion-from-noise",
        "figure": "diffusion"
    },
    {
        "title": "Flow matching, transport and rectified flow",
        "summary": "Two paths cross. Derive conditional flow matching, change the endpoint pairs and see what straightening can buy a solver.",
        "date": "Dec 13, 2026",
        "slug": "flow-matching-velocity",
        "link": "/blog/flow-matching-velocity",
        "figure": "flow"
    },
    {
        "title": "Why give an encoder a distribution?",
        "summary": "Derive the VAE lower bound and trade reconstruction against the cost of an informative latent code.",
        "date": "Dec 13, 2026",
        "slug": "vae-and-the-elbo",
        "link": "/blog/vae-and-the-elbo",
        "figure": "vae"
    },
    {
        "title": "What is a future reward worth?",
        "summary": "Choose an immediate reward or wait two steps. Propagate value backward and prove why iteration converges.",
        "date": "Dec 13, 2026",
        "slug": "bellman-value-iteration",
        "link": "/blog/bellman-value-iteration",
        "figure": "bellman"
    },
    {
        "title": "How does a policy learn?",
        "summary": "Differentiate a two-action policy. Test a baseline, a sampled update and the clipping rule in PPO.",
        "date": "Dec 13, 2026",
        "slug": "policy-gradient-and-ppo",
        "link": "/blog/policy-gradient-and-ppo",
        "figure": "policy"
    },
    {
        "title": "What survives when I throw the stream away?",
        "date": "May 24, 2026",
        "summary": "A three-update example connects streaming sketches with matrix queries.",
        "slug": "summer-randomized-algorithms-research",
        "link": "/blog/summer-randomized-algorithms-research"
    },
    {
        "title": "Three different ways to lose information",
        "date": "Jun 26, 2026",
        "summary": "Deleting a row, rounding a coordinate and estimating a trace need different tests.",
        "slug": "leverage-scores-turboquant-scalable-linear-algebra-experiments",
        "link": "/blog/leverage-scores-turboquant-scalable-linear-algebra-experiments"
    },
    {
        "title": "Where would you look for the first wrong digit?",
        "date": "May 24, 2026",
        "summary": "Trace one projection before comparing hundreds of solver iterations.",
        "slug": "translating-osqp-method-into-torch",
        "link": "/blog/translating-osqp-method-into-torch"
    },
    {
        "title": "Which backend actually solved my QP?",
        "date": "Jun 26, 2026",
        "summary": "Follow the tensors from autograd to the solver and check where the result came from.",
        "slug": "pygranso-torch-osqp-dense-reference-notes",
        "link": "/blog/pygranso-torch-osqp-dense-reference-notes"
    },
    {
        "title": "Two solvers agree. Did either solve the problem?",
        "date": "Sep 29, 2026",
        "summary": "A one-variable problem separates implementation agreement from numerical acceptance.",
        "slug": "solver-validation-and-release-readiness",
        "link": "/blog/solver-validation-and-release-readiness"
    },
    {
        "title": "When a trial update changes the next one",
        "date": "Sep 29, 2026",
        "summary": "Resetting the weights can leave a second experiment with a different starting point.",
        "slug": "multi-task-optimizer-reproduction",
        "link": "/blog/multi-task-optimizer-reproduction"
    },
    {
        "title": "Can the model read the same equation twice?",
        "date": "Apr 14, 2026",
        "summary": "Change how an expression is written and keep its mathematical structure fixed.",
        "slug": "why-representation-might-matter-for-pdes",
        "link": "/blog/why-representation-might-matter-for-pdes"
    },
    {
        "title": "Would the prediction survive a different background?",
        "date": "Apr 9, 2026",
        "summary": "Use a heatmap to propose a test, then change the image to check it.",
        "slug": "what-i-look-for-in-attention-maps",
        "link": "/blog/what-i-look-for-in-attention-maps"
    },
    {
        "title": "When a proof swaps two quantifiers",
        "date": "Oct 22, 2026",
        "summary": "Pick a vector after seeing the sketch. A two-dimensional example catches the gap.",
        "slug": "mathproof-skill-proof-auditing",
        "link": "/blog/mathproof-skill-proof-auditing"
    },
    {
        "title": "Fifteen minutes closer tonight, farther tomorrow",
        "date": "Apr 18, 2026",
        "summary": "A two-day route has a decision shared by both days.",
        "slug": "from-single-day-routes-to-multi-day-itineraries",
        "link": "/blog/from-single-day-routes-to-multi-day-itineraries"
    },
    {
        "title": "Rain at two. Which stop should move?",
        "date": "Jun 26, 2026",
        "summary": "A repair needs to preserve the parts of a trip that still work.",
        "slug": "from-weather-aware-to-context-aware-itinerary-repair",
        "link": "/blog/from-weather-aware-to-context-aware-itinerary-repair"
    },
    {
        "title": "Why start with an odd square?",
        "summary": "Pair the tiles of a square, then prove the original claim by turning it around.",
        "date": "Dec 13, 2026",
        "slug": "why-odd-squares-stay-odd",
        "link": "/blog/why-odd-squares-stay-odd",
        "figure": "parity"
    },
    {
        "title": "A rising line below zero",
        "summary": "Slide a line to break a claim about derivatives. Find the missing information and prove a repair.",
        "date": "Dec 13, 2026",
        "slug": "positive-slope-negative-value",
        "link": "/blog/positive-slope-negative-value",
        "figure": "slope"
    },
  ] as BlogPost[],
  photography: [
    {
      title: "A tip of the cap",
      image: "/assets/photos/maroon-brim-full.webp",
      thumbnail: "/assets/photos/maroon-brim-card.webp",
      location: "Minnesota, USA",
      date: "2025-09-27",
      description: "A little panda peeks over my shoulder as I lift the brim.",
      alt: "A young man in glasses touches the brim of a maroon UMN cap beneath sunlit leaves",
      category: "portraits",
      objectPosition: "center 43%",
    },
    {
      title: "By the bridge",
      image: "/assets/photos/white-parasol-full.webp",
      thumbnail: "/assets/photos/white-parasol-card.webp",
      location: "",
      date: "2022-05-19",
      description: "The arc of the parasol echoes the bridge across the water.",
      alt: "A woman in embroidered black hanfu turns beneath a white parasol beside the water",
      artPortrait: true,
      category: "portraits",
      objectPosition: "31% center",
    },
    {
      title: "The last warm light",
      image: "/assets/photos/last-light-portrait-full.webp",
      thumbnail: "/assets/photos/last-light-portrait-card.webp",
      location: "",
      date: "",
      description: "A thin line of sunlight traces her hair against the water.",
      alt: "A woman by the water lifts a black sleeve to her cheek in golden backlight",
      artPortrait: true,
      category: "portraits",
      objectPosition: "55% center",
    },
    {
      title: "First boat on West Lake",
      image: "/assets/photos/west-lake-boat-full.webp",
      thumbnail: "/assets/photos/west-lake-boat-card.webp",
      location: "West Lake, Hangzhou, China",
      date: "2023-12-02",
      description: "A boat crosses the first band of light below the pagoda.",
      alt: "A small boat on a peach-colored lake, with a pagoda on the distant ridge",
      category: "places",
      objectPosition: "55% center",
    },
    {
      title: "Stairs after dark",
      image: "/assets/photos/hong-kong-night-steps-full.webp",
      thumbnail: "/assets/photos/hong-kong-night-steps-card.webp",
      location: "Hong Kong SAR, China",
      date: "2025-08-09",
      description: "Violet light spills down the wall beside the market stalls.",
      alt: "Pedestrians climb a Hong Kong stairway between market stalls and a violet-lit building",
      category: "places",
      objectPosition: "center 70%",
    },
    {
      title: "The green stairwell",
      image: "/assets/photos/green-stairwell-full.webp",
      thumbnail: "/assets/photos/green-stairwell-card.webp",
      location: "",
      date: "2020-11-01",
      description: "The handrail changes direction twice before it reaches her.",
      alt: "A woman in a black dress sits to the right of a zigzag handrail on vivid green steps",
      artPortrait: true,
      category: "portraits",
      objectPosition: "100% center",
    },
    {
      title: "A turn of the brim",
      image: "/assets/photos/pink-bower-full.webp",
      thumbnail: "/assets/photos/pink-bower-card.webp",
      location: "",
      date: "",
      description: "Her fingers follow the curve of the hat. Her gaze slips past them.",
      alt: "A woman in white touches her straw hat in front of a wall of pink flowers",
      artPortrait: true,
      category: "portraits",
      objectPosition: "center 42%",
    },
    {
      title: "Up the slope",
      image: "/assets/photos/may-hillside-full.webp",
      thumbnail: "/assets/photos/may-hillside-card.webp",
      location: "Mississippi River Valley, USA",
      date: "2026-05-02",
      description: "A few steps up the rocks and the sky fills half the frame.",
      alt: "A smiling hiker in an orange hoodie and sunglasses beside a rocky slope under blue sky",
      category: "portraits",
      objectPosition: "center 10%",
    },
    {
      title: "Snow by the water",
      image: "/assets/photos/snow-hood-full.webp",
      thumbnail: "/assets/photos/snow-hood-card.webp",
      location: "",
      date: "",
      description: "The white hood almost disappears into the snow behind her.",
      alt: "A woman holds the white trim of her dark coat beside snowy water",
      artPortrait: true,
      category: "portraits",
      objectPosition: "center 33%",
    },
    {
      title: "One cloud, twice",
      image: "/assets/photos/cloud-lily-pads-full.webp",
      thumbnail: "/assets/photos/cloud-lily-pads-card.webp",
      location: "St. Paul, Minnesota, USA",
      date: "2025-09-21",
      description: "The second cloud floats among the lily pads.",
      alt: "A wide pond mirrors a white cloud above a low tree line, with lily pads in the foreground",
      category: "places",
      objectPosition: "46% center",
    },
    {
      title: "On the landing",
      image: "/assets/photos/landing-in-blue-full.webp",
      thumbnail: "/assets/photos/landing-in-blue-card.webp",
      location: "",
      date: "",
      description: "Warm wood on one side, a blue wall on the other. Her hand rests between them.",
      alt: "A woman sits on wooden stairs with one hand on the banister and a blue wall behind her",
      modelNickname: "子璇",
      artPortrait: true,
      category: "portraits",
      objectPosition: "65% center",
    },
    {
      title: "Looking up",
      image: "/assets/photos/toward-the-towers-full.webp",
      thumbnail: "/assets/photos/toward-the-towers-card.webp",
      location: "",
      date: "",
      description: "From pavement level, the towers lean in around her.",
      alt: "Low-angle portrait of a woman in a white shirt framed by converging skyscrapers",
      artPortrait: true,
      category: "portraits",
      objectPosition: "center 43%",
    },
    {
      title: "Under red lanterns",
      image: "/assets/photos/red-lantern-portrait-full.webp",
      thumbnail: "/assets/photos/red-lantern-portrait-card.webp",
      location: "",
      date: "",
      description: "The lanterns blur together just above her shoulder.",
      alt: "A woman in black looking toward the camera beneath glowing red lanterns",
      artPortrait: true,
      category: "portraits",
      objectPosition: "61% center",
    },
    {
      title: "Braided streams",
      image: "/assets/photos/valley-streams-full.webp",
      thumbnail: "/assets/photos/valley-streams-card.webp",
      location: "Alpine valley",
      date: "",
      description: "Below the jagged ridgeline, the river splits into silver threads.",
      alt: "A river branching across a green valley below rocky peaks and white clouds",
      category: "places",
      objectPosition: "43% center",
    },
    {
      title: "Ink and paper",
      image: "/assets/photos/ink-and-paper-full.webp",
      thumbnail: "/assets/photos/ink-and-paper-card.webp",
      location: "",
      date: "2022-07-12",
      description: "Ink marks repeat across the fan, the wall and the folds of her dress.",
      alt: "A woman looks up at a folding fan against a backdrop of Chinese calligraphy",
      modelNickname: "印尼语学姐",
      artPortrait: true,
      category: "portraits",
      objectPosition: "center 21%",
    },
    {
      title: "A clock in the water",
      image: "/assets/photos/tsim-sha-tsui-clock-full.webp",
      thumbnail: "/assets/photos/tsim-sha-tsui-clock-card.webp",
      location: "Tsim Sha Tsui, Hong Kong SAR, China",
      date: "2025-06-28",
      description: "Two rows of palms lead to the clock tower and back again in the pool.",
      alt: "The red brick clock tower in Tsim Sha Tsui reflected in a long pool lined with palms",
      category: "places",
      objectPosition: "center 16%",
    },
    {
      title: "A glance back",
      image: "/assets/photos/seattle-look-back-full.webp",
      thumbnail: "/assets/photos/seattle-look-back-card.webp",
      location: "Seattle, Washington, USA",
      date: "2026-03-09",
      description: "I turned around for the photo and left the whole city behind me.",
      alt: "A man in a gray jacket turning to smile at the camera above the Seattle skyline",
      category: "portraits",
      objectPosition: "57% center",
    },
    {
      title: "The lion and the fan",
      image: "/assets/photos/lion-and-fan-full.webp",
      thumbnail: "/assets/photos/lion-and-fan-card.webp",
      location: "",
      date: "",
      description: "She raises a round fan beneath the much larger eyes of the lion.",
      alt: "A woman with a round fan beside a white lion dance costume on a stone bridge at night",
      artPortrait: true,
      category: "portraits",
      objectPosition: "42% center",
    },
    {
      title: "In black and white",
      image: "/assets/photos/studio-monochrome-full.webp",
      thumbnail: "/assets/photos/studio-monochrome-card.webp",
      location: "Portrait study",
      date: "2022-12-11",
      description: "A tilted head, a hand under the chin and a little light on the rims of my glasses.",
      alt: "Black-and-white close-up of a man in round glasses resting his chin on his hand",
      category: "portraits",
      objectPosition: "54% center",
    },
    {
      title: "One more turn",
      image: "/assets/photos/carousel-lights-full.webp",
      thumbnail: "/assets/photos/carousel-lights-card.webp",
      location: "Hong Kong SAR, China",
      date: "2025-08-01",
      description: "The carousel lights catch the twists in the brass pole.",
      alt: "A young man in a white polo shirt holds a gold carousel pole under rows of warm lights",
      category: "portraits",
      objectPosition: "center 47%",
    },
    {
      title: "Off the water",
      image: "/assets/photos/autumn-canoes-full.webp",
      thumbnail: "/assets/photos/autumn-canoes-card.webp",
      location: "Minnesota, USA",
      date: "2025-11-01",
      description: "The canoes are upside down for the season. Leaves are already covering the path.",
      alt: "Red, white and blue canoes stacked beneath golden trees beside a leaf-covered path",
      category: "places",
      objectPosition: "44% center",
    },
    {
      title: "On a diagonal",
      image: "/assets/photos/diagonal-shadow-full.webp",
      thumbnail: "/assets/photos/diagonal-shadow-card.webp",
      location: "",
      date: "2022-09-11",
      description: "A dark diagonal cuts across the frame just below her eyes.",
      alt: "A woman in black raises her hand above her eyes behind a diagonal line in the foreground",
      artPortrait: true,
      category: "portraits",
      objectPosition: "center 53%",
    },
    {
      title: "A red stripe on Superior",
      image: "/assets/photos/superior-wake-full.webp",
      thumbnail: "/assets/photos/superior-wake-card.webp",
      location: "Lake Superior, Minnesota, USA",
      date: "2025-04-19",
      description: "The boat draws a white line across the darker bands of blue.",
      alt: "A red and white boat trailing a wake across the blue water of Lake Superior",
      category: "places",
    },
    {
      title: "October morning",
      image: "/assets/photos/october-lawn-full.webp",
      thumbnail: "/assets/photos/october-lawn-card.webp",
      location: "Minnesota, USA",
      date: "2025-10-24",
      description: "The trees have turned gold, but the grass is still summer green.",
      alt: "Two golden trees cast long shadows across a green lawn under a clear blue sky",
      category: "places",
      objectPosition: "center 53%",
    },
    {
      title: "Against the grain",
      image: "/assets/photos/sandstone-portrait-full.webp",
      thumbnail: "/assets/photos/sandstone-portrait-card.webp",
      location: "Southwestern United States",
      date: "2025-12-25",
      description: "The slant of the sandstone is easier to see with someone standing still.",
      alt: "A traveler in a pale jacket standing against sweeping bands of red sandstone",
      category: "portraits",
      objectPosition: "center 93%",
    },
    {
      title: "A flower at night",
      image: "/assets/photos/night-bloom-full.webp",
      thumbnail: "/assets/photos/night-bloom-card.webp",
      location: "",
      date: "2022-05-14",
      description: "In the cool light, the flower and her lips hold the only red.",
      alt: "A woman in a black dress leans forward holding a red flower against deep green foliage",
      artPortrait: true,
      category: "portraits",
      objectPosition: "49% center",
    },
    {
      title: "Above the traffic",
      image: "/assets/photos/flowers-over-traffic-full.webp",
      thumbnail: "/assets/photos/flowers-over-traffic-card.webp",
      location: "",
      date: "",
      description: "She holds the flowers still as headlights draw long lines below.",
      alt: "A woman in black holds flowers above a road streaked with light at night",
      artPortrait: true,
      category: "portraits",
      objectPosition: "57% center",
    },
    {
      title: "Long shadows",
      image: "/assets/photos/dalian-long-shadows-full.webp",
      thumbnail: "/assets/photos/dalian-long-shadows-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2023-01-15",
      description: "Two people stop in the winter sun. Their dog turns back to look at them.",
      alt: "Two people and a small dog casting long shadows on curved paving in black and white",
      category: "places",
      objectPosition: "20% center",
    },
    {
      title: "Snow over the pond",
      image: "/assets/photos/longwood-snow-full.webp",
      thumbnail: "/assets/photos/longwood-snow-card.webp",
      location: "Longwood Gardens, Pennsylvania, USA",
      date: "2024-12-20",
      description: "Snow falls between the tree and its reflection. A ripple breaks the gold into pieces.",
      alt: "Falling snow in front of a tree strung with golden lights reflected in a dark pond",
      category: "places",
      objectPosition: "47% center",
    },
    {
      title: "Parallel lines",
      image: "/assets/photos/st-paul-platform-full.webp",
      thumbnail: "/assets/photos/st-paul-platform-card.webp",
      location: "St. Paul, Minnesota, USA",
      date: "2025-09-21",
      description: "A stripe of yellow runs along the train and another along the platform.",
      alt: "A blue and yellow light rail train beside a yellow platform edge and brick buildings in St. Paul",
      category: "places",
      objectPosition: "center 48%",
    },
    {
      title: "One eye closed",
      image: "/assets/photos/rose-over-one-eye-full.webp",
      thumbnail: "/assets/photos/rose-over-one-eye-card.webp",
      location: "",
      date: "",
      description: "She covers one eye with a rose and closes the other.",
      alt: "A smiling woman holds a red rose over one eye against a painted red and orange wall",
      modelNickname: "Judge",
      artPortrait: true,
      category: "portraits",
      objectPosition: "45% center",
    },
    {
      title: "At the organ",
      image: "/assets/photos/longwood-organ-full.webp",
      thumbnail: "/assets/photos/longwood-organ-card.webp",
      location: "Longwood Gardens, Pennsylvania, USA",
      date: "2024-12-20",
      description: "The lamp above the score lights up the organist’s hands.",
      alt: "An organist leaning over several rows of keys beside a lit Christmas tree",
      category: "portraits",
      objectPosition: "51% center",
    },
    {
      title: "A blue Christmas",
      image: "/assets/photos/longwood-blue-full.webp",
      thumbnail: "/assets/photos/longwood-blue-card.webp",
      location: "Longwood Gardens, Pennsylvania, USA",
      date: "2024-12-20",
      description: "Blue lights tint the snow on the lowest branches.",
      alt: "A man in glasses and a knit cap standing in front of a Christmas tree lit in blue",
      category: "portraits",
      objectPosition: "51% center",
    },
    {
      title: "Cardinal in April",
      image: "/assets/photos/spring-cardinal-full.webp",
      thumbnail: "/assets/photos/spring-cardinal-card.webp",
      location: "Minnesota, USA",
      date: "2025-04-26",
      description: "The branches are still bare. One patch of red gives the bird away.",
      alt: "A red cardinal perched among bare branches against a deep blue sky",
      category: "places",
      objectPosition: "39% center",
    },
    {
      title: "Halfway down",
      image: "/assets/photos/half-open-window-full.webp",
      thumbnail: "/assets/photos/half-open-window-card.webp",
      location: "",
      date: "",
      description: "The window stops just below her lips. A cool light falls across her face.",
      alt: "A woman in purple looks out through a partly open car window at night",
      artPortrait: true,
      category: "portraits",
      objectPosition: "40% center",
    },
    {
      title: "Dusk on the Mall",
      image: "/assets/photos/mall-silhouettes-full.webp",
      thumbnail: "/assets/photos/mall-silhouettes-card.webp",
      location: "Washington, DC, USA",
      date: "2025-03-11",
      description: "At dusk, the people walking in opposite directions share a single line of sky.",
      alt: "Silhouettes of pedestrians crossing a low rise beneath a lavender evening sky",
      category: "places",
      objectPosition: "58% center",
    },
    {
      title: "A strand of light",
      image: "/assets/photos/tree-of-lights-full.webp",
      thumbnail: "/assets/photos/tree-of-lights-card.webp",
      location: "",
      date: "2021-10-05",
      description: "The little bulbs wind up the trunk, lighting one side of her face.",
      alt: "A woman in white beside a tree wrapped in warm string lights",
      artPortrait: true,
      category: "portraits",
      objectPosition: "42% center",
    },
    {
      title: "Across the tidal flats",
      image: "/assets/photos/wenzhou-tidal-bridge-full.webp",
      thumbnail: "/assets/photos/wenzhou-tidal-bridge-card.webp",
      location: "Wenzhou, Zhejiang, China",
      date: "",
      description: "A long line of piers runs between the mudflats and a band of pink sky.",
      alt: "Twin bridge towers rising above exposed tidal flats under a coral sky",
      category: "places",
      objectPosition: "50% center",
    },
    {
      title: "Red berries in the snow",
      image: "/assets/photos/ruian-snow-berries-full.webp",
      thumbnail: "/assets/photos/ruian-snow-berries-card.webp",
      location: "Rui’an, Zhejiang, China",
      date: "2024-01-23",
      description: "Snow settles on the broad leaves. A single cluster of berries hangs clear of it.",
      alt: "A spray of red berries against dark green leaves covered in fresh snow",
      category: "places",
      objectPosition: "39% center",
    },
    {
      title: "Night crossing",
      image: "/assets/photos/wenzhou-crossing-full.webp",
      thumbnail: "/assets/photos/wenzhou-crossing-card.webp",
      location: "Wenzhou, Zhejiang, China",
      date: "2021-02-15",
      description: "From above, the crosswalks draw a box around a few cars still moving through the light.",
      alt: "An aerial view of a busy intersection with amber streetlights and blue storefront lights",
      category: "places",
      objectPosition: "50% center",
    },
    {
      title: "Spokes of light",
      image: "/assets/photos/wheel-of-light-full.webp",
      thumbnail: "/assets/photos/wheel-of-light-card.webp",
      location: "",
      date: "2022-08-27",
      description: "Blue and violet spokes fan out behind her shoulder.",
      alt: "A woman with clasped hands looks back in front of the blue and violet spokes of a Ferris wheel",
      modelNickname: "乐乐",
      artPortrait: true,
      category: "portraits",
      objectPosition: "center 13%",
    },
    {
      title: "By the Great Wheel",
      image: "/assets/photos/seattle-wheel-full.webp",
      thumbnail: "/assets/photos/seattle-wheel-card.webp",
      location: "Seattle, Washington, USA",
      date: "2026-03-09",
      description: "The sun came out on the waterfront and drew a mesh of shadows across the walkway.",
      alt: "A man in sunglasses by a railing with the Seattle Great Wheel and the bay behind him",
      category: "portraits",
      objectPosition: "36% center",
    },
    {
      title: "Through the rain",
      image: "/assets/photos/clear-umbrella-full.webp",
      thumbnail: "/assets/photos/clear-umbrella-card.webp",
      location: "",
      date: "2023-01-13",
      description: "A little light catches her cheek and the drops on the umbrella.",
      alt: "A woman holding a clear umbrella dotted with raindrops against a dark background",
      artPortrait: true,
      category: "portraits",
      objectPosition: "48% center",
    },
    {
      title: "October colonnade",
      image: "/assets/photos/autumn-columns-full.webp",
      thumbnail: "/assets/photos/autumn-columns-card.webp",
      location: "Minnesota, USA",
      date: "2024-10-14",
      description: "A few branches hang just low enough to brush the tops of the columns.",
      alt: "Golden leaves hanging over the fluted stone columns of a portico",
      category: "places",
    },
    {
      title: "Behind the lens",
      image: "/assets/photos/library-camera-full.webp",
      thumbnail: "/assets/photos/library-camera-card.webp",
      location: "Bookshelves",
      date: "2021-10-31",
      description: "For once, the front of the lens makes it into the photograph.",
      alt: "A man holding a camera to his eye in front of shelves of colorful books",
      category: "portraits",
      objectPosition: "44% center",
    },
    {
      title: "Under the moss",
      image: "/assets/photos/moss-trail-full.webp",
      thumbnail: "/assets/photos/moss-trail-card.webp",
      location: "Pacific Northwest, USA",
      date: "2026-03-10",
      description: "Moss hangs from both sides of the trail, leaving a narrow opening for a walker.",
      alt: "A hiker on a winding path beneath arching branches thick with green moss",
      category: "places",
      objectPosition: "93% center",
    },
    {
      title: "Lanterns over Mayu",
      image: "/assets/photos/mayu-lanterns-full.webp",
      thumbnail: "/assets/photos/mayu-lanterns-card.webp",
      location: "Mayu, Rui’an, Zhejiang, China",
      date: "2024-01-28",
      description: "Each string of lanterns leads to the same point at the far end of the street.",
      alt: "Rows of round multicolored lanterns converging against a black sky",
      category: "places",
    },
    {
      title: "Above the valley",
      image: "/assets/photos/ridge-portrait-full.webp",
      thumbnail: "/assets/photos/ridge-portrait-card.webp",
      location: "Pacific Northwest, USA",
      date: "2026-03-10",
      description: "A walking stick, a rocky ledge and a clear view across the valley to the snow.",
      alt: "A hiker with a wooden staff on a rocky overlook above a forested valley and snowy peaks",
      category: "portraits",
      objectPosition: "20% center",
    },
    {
      title: "Road to the buttes",
      image: "/assets/photos/monument-road-full.webp",
      thumbnail: "/assets/photos/monument-road-card.webp",
      location: "Monument Valley, USA",
      date: "2025-12-25",
      description: "The road narrows to a point at the foot of the first sandstone tower.",
      alt: "A straight road approaching red sandstone buttes beneath white clouds",
      category: "places",
      objectPosition: "43% center",
    },
{
    "title": "A pier in evening light",
    "image": "/assets/photos/shandong-pier-light-full.webp",
    "thumbnail": "/assets/photos/shandong-pier-light-card.webp",
    "location": "Shandong coast, China",
    "date": "2025-06-07",
    "description": "A narrow pier reaches over still water as late sunlight breaks through the clouds.",
    "alt": "A pier crossing calm water beneath a hazy golden sky",
    "category": "places"
},
{
    "title": "Afterglow on the coast",
    "image": "/assets/photos/yangma-island-afterglow-full.webp",
    "thumbnail": "/assets/photos/yangma-island-afterglow-card.webp",
    "location": "Yangma Island, Shandong, China",
    "date": "2025-06-07",
    "description": "The last pink light stretches across an open horizon above the quiet shoreline.",
    "alt": "Pink clouds above a calm sea at dusk",
    "category": "places"
},
{
    "title": "Last light in Washington",
    "image": "/assets/photos/washington-last-light-full.webp",
    "thumbnail": "/assets/photos/washington-last-light-card.webp",
    "location": "Washington, DC, USA",
    "date": "2025-03-12",
    "description": "Low sunlight settles behind the monument and the bare trees of the National Mall.",
    "alt": "Golden sunset beyond the National Mall with silhouetted trees and a monument",
    "category": "places"
},
{
    "title": "Looking up in Denver",
    "image": "/assets/photos/denver-looking-up-full.webp",
    "thumbnail": "/assets/photos/denver-looking-up-card.webp",
    "location": "Denver, Colorado, USA",
    "date": "2025-04-02",
    "description": "Concentric rings, pale stone, and warm light draw the eye into the dome.",
    "alt": "An ornate circular dome seen from directly below",
    "category": "places"
},
{
    "title": "A ribbon of canyon light",
    "image": "/assets/photos/canyon-light-full.webp",
    "thumbnail": "/assets/photos/canyon-light-card.webp",
    "location": "Southwestern United States",
    "date": "2025-12-25",
    "description": "A narrow opening lights the folds of sandstone from above.",
    "alt": "Sunlight entering a narrow red sandstone slot canyon",
    "category": "places"
},
{
    "title": "Through canyon country",
    "image": "/assets/photos/canyon-country-full.webp",
    "thumbnail": "/assets/photos/canyon-country-card.webp",
    "location": "Southwestern United States",
    "date": "2025-12-27",
    "description": "Warm cliffs and a cool valley share the frame beneath a streaked winter sky.",
    "alt": "Sunlit sandstone cliffs rising above a shadowed canyon valley",
    "category": "places"
},
{
    "title": "The city between buildings",
    "image": "/assets/photos/city-between-buildings-full.webp",
    "thumbnail": "/assets/photos/city-between-buildings-card.webp",
    "location": "United States · travel journal",
    "date": "2026-03-10",
    "description": "A passage between brick walls opens onto the brighter street beyond.",
    "alt": "A narrow city passage with brick walls, hanging lights, and distant pedestrians",
    "category": "places"
},
{
    "title": "Light on the forest floor",
    "image": "/assets/photos/forest-floor-light-full.webp",
    "thumbnail": "/assets/photos/forest-floor-light-card.webp",
    "location": "United States · travel journal",
    "date": "2026-03-11",
    "description": "Slanting light reveals the texture of trunks, fallen branches, and the steep forest floor.",
    "alt": "Sunlight falling across tree trunks and a wooded slope",
    "category": "places"
},
    {
      title: "Blue Ridge Solitude",
      image: "/assets/photos/blue-ridge-solitude-full.webp",
      thumbnail: "/assets/photos/blue-ridge-solitude-card.webp",
      location: "Blue Ridge Mountains, Virginia, USA",
      date: "2025-03-11",
      description: "A lone figure crossing the winter meadow beneath the layered Blue Ridge—an image about scale, stillness, and the distance between departure and arrival.",
      alt: "A lone figure standing in a winter meadow above layered blue mountain ridges",
      featured: true,
      category: "places",
      overlayLabel: "Blue Ridge",
      objectPosition: "center 58%",
    },
    {
      title: "Turquoise Edge of Dalian",
      image: "/assets/photos/dalian-turquoise-coast-full.webp",
      thumbnail: "/assets/photos/dalian-turquoise-coast-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2025-06-05",
      description: "Clear turquoise water gathers beneath the rust-colored cliffs, turning the coastline into bands of stone, light, and open sea.",
      alt: "Turquoise seawater meeting a rocky coastline below the cliffs of Dalian",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Sea Through Stone",
      image: "/assets/photos/dalian-cave-aperture-full.webp",
      thumbnail: "/assets/photos/dalian-cave-aperture-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2025-06-05",
      description: "A natural opening in the weathered coastal rock frames a small field of blue, compressing the scale of sea and sky into a quiet window.",
      alt: "Blue sea framed through a natural aperture in warm coastal rock",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Dragons in Glaze",
      image: "/assets/photos/beijing-dragon-wall-full.webp",
      thumbnail: "/assets/photos/beijing-dragon-wall-card.webp",
      location: "Forbidden City, Beijing, China",
      date: "2024-02-18",
      description: "Glazed dragons move across a field of turquoise and gold, where imperial symbolism survives through color, rhythm, and fired clay.",
      alt: "Glazed dragon reliefs in turquoise, gold, and green at the Forbidden City",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Xiwān Sunrise",
      image: "/assets/photos/xiwan-sunrise-reflection-full.webp",
      thumbnail: "/assets/photos/xiwan-sunrise-reflection-card.webp",
      location: "Xiwān, Zhejiang, China",
      date: "2024-02-11",
      description: "The rising sun draws a narrow copper path across the tidal water, held between a dark horizon and the first color of morning.",
      alt: "A red sunrise reflected as a vertical path of light across calm tidal water",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Waiting for Sunrise at Xiwān",
      image: "/assets/photos/xiwan-first-light-full.webp",
      thumbnail: "/assets/photos/xiwan-first-light-card.webp",
      location: "Xiwān, Wenzhou, Zhejiang, China",
      date: "2024-02-11",
      description: "At 6:22 the sun was still below the horizon. The tide had already turned pink.",
      alt: "Silhouettes on the wet sand at Xiwān reflected in the pink light before sunrise",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "From Mount Daluo",
      image: "/assets/photos/daluo-overlook-full.webp",
      thumbnail: "/assets/photos/daluo-overlook-card.webp",
      location: "Mount Daluo, Wenzhou, Zhejiang, China",
      date: "2023-01-30",
      description: "From Mount Daluo, I could follow the rooftops all the way across the valley to the blue ridges beyond.",
      alt: "Green slopes on Mount Daluo framing Wenzhou’s rooftops and distant blue ridges",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Wall Across Winter",
      image: "/assets/photos/great-wall-winter-full.webp",
      thumbnail: "/assets/photos/great-wall-winter-card.webp",
      location: "Great Wall, Beijing, China",
      date: "2024-02-18",
      description: "The Great Wall climbs through the muted winter ridges, its watchtowers measuring distance against a landscape larger than memory.",
      alt: "The Great Wall crossing layered brown mountain ridges in winter",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Under the Capitol Dome",
      image: "/assets/photos/denver-capitol-dome-full.webp",
      thumbnail: "/assets/photos/denver-capitol-dome-card.webp",
      location: "Colorado State Capitol, Denver, Colorado, USA",
      date: "2025-04-01",
      description: "Warm galleries rise toward the illuminated dome, their symmetry turning civic architecture into a study of circles, repetition, and light.",
      alt: "Symmetrical interior galleries rising beneath the Colorado State Capitol dome",
      category: "places",
      objectPosition: "center",
    },
    {
      title: "Hong Kong Victoria Bay Skyline",
      image: "/assets/photos/hk-1.jpg",
      thumbnail: "/assets/photos/hk-1-card.webp",
      location: "Tsim Sha Tsui, Hong Kong SAR, China",
      date: "2025-05-19",
      description: "The way going back to Wenzhou: MSP-CHI-HKG. The skyline is so amazing! You can see how prosperous this place is!",
      category: "places",
    },
    {
      title: "Lake Superior Lake Shore",
      image: "/assets/photos/Lake_Superior-1.JPEG",
      thumbnail: "/assets/photos/Lake_Superior-1-card.webp",
      location: "Tettegouche State Park, Silver Bay, MN 55614, USA",
      date: "2026-04-12",
      description: "Camping in Lake Superior in Tettegouche State Park.",
      category: "places",
    },
    {
      title: "大連棒箠島 sea shore",
      image: "/assets/photos/dalian-1.jpg",
      thumbnail: "/assets/photos/dalian-1-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2025-06-10",
      description: "The trip with Yat-Nie Caa and Huang Jie to Dalian and Yantai. We passed the hike trail to Bangchui for free!",
      category: "places",
    },
    {
      title: "大連漁人碼頭（蔡）",
      image: "/assets/photos/dalian-2.jpg",
      thumbnail: "/assets/photos/dalian-2-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2025-06-11",
      description: "My best friend Yat-Nie Caa since my high school. Glad to hang out with her when I come back from US!",
      alt: "A portrait at Dalian Fisherman's Wharf",
      category: "portraits",
      objectPosition: "center 28%",
    },
    {
      title: "大連海蝕溶洞",
      image: "/assets/photos/dalian-3.jpg",
      thumbnail: "/assets/photos/dalian-3-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2025-06-10",
      description: "The trial around the sea of Dalian close to 棒槌島.",
      category: "places",
    },
    {
      title: "大連漁人碼頭及鐘樓",
      image: "/assets/photos/dalian-4.jpg",
      thumbnail: "/assets/photos/dalian-4-card.webp",
      location: "Dalian, Liaoning, China",
      date: "2025-06-11",
      description: "The Overview of the 漁人碼頭 and the clock tower.",
      category: "places",
    },
    {
      title: "北京皇家建築",
      image: "/assets/photos/Peking-1.JPG",
      thumbnail: "/assets/photos/Peking-1-card.webp",
      location: "Peking, China",
      date: "2025-06-20",
      description: "落日下的北京皇家建築，金碧輝煌",
      category: "places",
    },
    {
      title: "菜菜的畢業照",
      image: "/assets/photos/Yaanee-1.JPG",
      thumbnail: "/assets/photos/Yaanee-1-card.webp",
      location: "Hang Chow, Che Kiang, China",
      date: "2025-06-15",
      description: "菜菜的畢業照，可愛捏",
      alt: "A graduation portrait in Hangzhou",
      category: "portraits",
      objectPosition: "center 24%",
    },
    {
      title: "南京鷄鳴寺",
      image: "/assets/photos/nanking-1.jpg",
      thumbnail: "/assets/photos/nanking-1-card.webp",
      location: "Nanking, Chiang Soo, China",
      date: "2021-10-06",
      description: "南京鷄鳴寺, Awesome architecture!",
      category: "places",
    },
    {
      title: "南京鷄鳴寺(黑白)",
      image: "/assets/photos/nanking-2.png",
      thumbnail: "/assets/photos/nanking-2-card.webp",
      location: "Nanking, Chiang Soo, China",
      date: "2021-10-06",
      description: "南京鷄鳴寺, Awesome architecture! (黑白底)",
      category: "places",
    },
    {
      title: "泉州惠傢女",
      image: "/assets/photos/quanzhou-1.jpg",
      thumbnail: "/assets/photos/quanzhou-1-card.webp",
      location: "Tsuan Chow, Fujian, China",
      date: "2025-06-20",
      description: "The sea of 泉州 around 惠家女",
      category: "places",
    },
  ] as PhotographyItem[],
};
