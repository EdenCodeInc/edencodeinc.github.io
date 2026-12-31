export type NewsItem = {
  date: string;
  title: string;
  description: string;
  category: string;
  link?: string;
  linkLabel?: string;
  link2?: string;
  link2Label?: string;
  isHighlight?: boolean;
  isSpecial?: boolean;
};

/** Newest first. The three stories on the home page are picked in pages/home.tsx. */
export const newsItems: NewsItem[] = [
  {
    date: "2026-11-16",
    title: "SC26: AI Error Protection for 4,600+ Logical Qubits",
    description: "In simulation, EdenCode’s AI decoder protects a qLDPC code encoding over 4,600 logical qubits, with approximately 50% lower block logical error rate than the configured BP+OSD and Relay-BP baselines. Developed using NVIDIA H200 and B300 GPUs, the decoder model factory learns from decoding experience. Companion FPGA QDPU work uses NVIDIA NVQLink technology to connect quantum data processing with accelerated computing.",
    category: "SC26",
    link: "/blog-sc26-quantum-ai-infrastructure",
    linkLabel: "READ_MORE",
    isHighlight: true,
  },
  {
    date: "2026-11-13",
    title: "EdenCode Advances FPGA-Based Quantum Data Processing for Neutral-Atom Systems",
    description: "Our quantum data processing unit connects quantum measurements with control decisions through FPGA processing. The preprint presents neutral-atom array assembly and learned qLDPC kernels, reports board-level NVQLink transport to NVIDIA DGX Spark, and proposes a GPU outer loop for model updates.",
    category: "RESEARCH",
    link: "/blog-quantum-data-processing-unit",
    linkLabel: "READ_MORE",
    link2: "https://arxiv.org/abs/2611.17652",
    link2Label: "READ_PAPER",
    isHighlight: true,
  },
  {
    date: "2026-10-30",
    title: "EdenCode Introduces a Decoder Model Factory for Quantum LDPC Codes",
    description: "Our new arXiv preprint introduces GraphMP and a decoder model factory that turns verified search trajectories into training data for successive models. Trained on three tasks and evaluated on twelve, the same model transfers to unseen codes and noise settings without fine-tuning. Simulation experiments demonstrate improvement across generations and adaptation after a change in the noise model.",
    category: "RESEARCH",
    link: "/blog-decoder-factory",
    linkLabel: "READ_MORE",
    link2: "https://arxiv.org/abs/2610.41398",
    link2Label: "READ_PAPER",
    isHighlight: true,
  },
  {
    date: "2026-10-27",
    title: "How Much Quantum Measurement Data Does a Generative Model Need?",
    description: "A new preprint by Shuhan Zhang and Yi-Zhuang You connects model capacity to finite measurement data through a bias–variance framework. For local autoregressive models, discarded conditional information sets the representation bias, while a smoothed histogram learner gives an exact finite-sample estimation cost. Tests on Ising measurement distributions predict the optimal context radius and explain contrasting learning curves in gapped and critical regimes.",
    category: "RESEARCH",
    link: "/blog-sample-complexity",
    linkLabel: "READ_MORE",
    link2: "https://arxiv.org/abs/2610.38028",
    link2Label: "READ_PAPER",
    isHighlight: true,
  },
  {
    date: "2026-07-27",
    title: "Co-Founder Yi-Zhuang You Coordinates KITP 'AI for Quantum Matter' Program",
    description: "EdenCode co-founder and CTO Yi-Zhuang You is a coordinator of the Kavli Institute for Theoretical Physics program 'AI for Quantum Matter' (July 27 – October 8, 2026) and its conference 'Artificial Intelligence at the Quantum Frontier' (September 28 – October 1), bringing together researchers across machine learning, quantum many-body physics, and quantum information at UC Santa Barbara.",
    category: "NEWS",
    link: "https://www.kitp.ucsb.edu/activities/aiqmatter26",
    linkLabel: "KITP_PROGRAM",
    link2: "https://www.kitp.ucsb.edu/activities/aiqmatter-c26",
    link2Label: "CONFERENCE",
  },
  {
    date: "2026-07-22",
    title: "EdenCode Wins DOE Genesis Mission Award with UC San Diego & Berkeley Lab",
    description: "EdenCode, UC San Diego, and Lawrence Berkeley National Laboratory were awarded a $740K+ U.S. Department of Energy Genesis Mission project to advance AI-accelerated quantum computing. Selected from more than 5,000 applications, only 278 projects were funded (<6%), in one of DOE's most competitive calls to date. The collaboration unites academia, national labs, and industry to build AI-driven technologies for practical quantum computing.",
    category: "DOE_AWARD",
    link: "https://www.energy.gov/articles/secretary-energy-chris-wright-announces-first-genesis-mission-projects-selected-accelerate",
    linkLabel: "DOE_ANNOUNCEMENT",
    link2: "https://today.ucsd.edu/story/genesis-mission-to-fund-new-scientific-ai-tools",
    link2Label: "UCSD_NEWS",
    isHighlight: true,
  },
  {
    date: "2026-05-04",
    title: "EdenCode Benchmarks Quantum Error Detection on 74-Qubit IBM Hardware",
    description: "New EdenCode research paper benchmarks quantum error detection on IBM superconducting hardware at up to 74 physical qubits, and maps the practical pseudothreshold for near-term devices. Two bottlenecks emerge: exponential sample overhead and exponential classical decoding cost. AI-accelerated decoding offers a complementary path through these constraints, and addressing them is a central focus of EdenCode's technology.",
    category: "RESEARCH",
    link: "https://arxiv.org/abs/2605.02861",
    linkLabel: "READ_PAPER",
    isHighlight: true,
  },
  {
    date: "2026-04-14",
    title: "Graph Transformer Decoder Released on World Quantum Day",
    description: "EdenCode publicly releases the Graph Transformer Decoder — an attention-based neural network approaching the theoretically optimal error threshold on surface codes and demonstrating the first neural scaling laws in quantum error correction. A single foundational model generalizes across code distances d = 3 to 21 without retraining.",
    category: "MODEL_RELEASE",
    link: "/blog-graph-transformer",
    linkLabel: "READ_MORE",
    link2: "https://github.com/EdenCodeInc/transformer-decoder",
    link2Label: "GITHUB",
    isHighlight: true,
  },
  {
    date: "2026-04-14",
    title: "World Quantum Day: EdenCode Featured in NVIDIA Ising Launch",
    description: "EdenCode obtained early access to NVIDIA's Ising Decoding framework and applied it to quantum error correction beyond its original design. Using the Ising CNN on H200 GPUs, we demonstrated that the architecture successfully generalizes to repetition code Tanner graphs with up to 2× LER improvement and 7× PyMatching speedup, validating a universal AI decoder framework across code families.",
    category: "NVIDIA_COLLABORATION",
    link: "/blog-nvidia-ising",
    linkLabel: "READ_MORE",
    link2: "https://nvidianews.nvidia.com/news/nvidia-launches-ising-the-worlds-first-open-ai-models-to-accelerate-the-path-to-useful-quantum-computers",
    link2Label: "NVIDIA_ISING",
    isSpecial: true,
  },
  {
    date: "2026-03-20",
    title: "EdenCode Sponsors Stanford Qfarm Workshop, CTO Panelist",
    description: "EdenCode sponsored Cal-Bay Quantum School and CTO joined panel discussion on 'Broad Applications of Quantum Hardware: Sensing, Networking, AI'",
    category: "NEWS",
    link: "https://qfarm.stanford.edu/events/conference-workshop/2026-cal-bay-quantum-school",
  },
  {
    date: "2026-01-24",
    title: "EdenCode Emerges from Stealth with Pre-Seed Funding",
    description: "EdenCode officially launched operations after closing pre-seed funding round. The Quantum Insider featured the company's emergence from stealth with real-time AI decoder technology for quantum error correction ecosystems",
    category: "ANNOUNCEMENT",
    link: "https://thequantuminsider.com/2026/01/24/edencode-emerges-from-stealth-with-real-time-ai-decoder-for-quantum-error-correction/",
  },
];
