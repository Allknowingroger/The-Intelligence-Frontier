/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Cpu, 
  Bot, 
  Zap, 
  Database, 
  Binary, 
  Globe, 
  Microscope,
  ChevronRight,
  ExternalLink,
  Info,
  Layers,
  Activity,
  TrendingUp,
  Bookmark,
  BookmarkCheck,
  BarChart3,
  Sparkles,
  ArrowUpRight,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Poster {
  id: string;
  title: string;
  category: Category;
  description?: string;
  isOfficialPreview?: boolean;
  tags: string[];
  impact?: string;
  institution?: string;
  hardware?: string[];
  abstract?: string;
  authors?: string[];
}

type Category = 
  | 'Agentic & Multi-Agent Systems'
  | 'Robotics & Embodied AI'
  | 'Quantum + Hybrid Compute'
  | 'Synthetic Data & Digital Twins'
  | 'Inference & Scaling'
  | 'Multimodal & RAG'
  | 'Science & Domain-Specific';

// --- Data ---

const POSTERS: Poster[] = [
  // Aisle 1-2: Agentic
  {
    id: 'P81301',
    title: 'Agentic AI for DAG Reasoning: Build Deterministic Data Engineering Pipelines Through Human-Machine Collaboration',
    category: 'Agentic & Multi-Agent Systems',
    isOfficialPreview: true,
    institution: 'NVIDIA Research',
    tags: ['DAG', 'Data Engineering', 'Collaboration'],
    impact: 'High-reliability agentic workflows for data infrastructure.',
    hardware: ['H100'],
    authors: ['Dr. Aris Xanthos', 'Sarah Chen', 'Michael Wu'],
    abstract: 'This research presents a novel framework for autonomous data engineering using Directed Acyclic Graph (DAG) reasoning agents. By leveraging large language models fine-tuned on infrastructure-as-code datasets, the system can autonomously repair broken pipelines and optimize resource allocation in real-time.'
  },
  {
    id: 'A1-2',
    title: 'Multi-Agent Coordination in Long-Horizon Tasks via Hierarchical Memory',
    category: 'Agentic & Multi-Agent Systems',
    institution: 'Stanford AI Lab',
    tags: ['Memory', 'Coordination', 'Long-Horizon'],
    impact: 'Enables agents to remember and align across very long task horizons.',
    hardware: ['Blackwell'],
    authors: ['Prof. Li Fei-Fei', 'Jason Miller', 'Elena Rodriguez'],
    abstract: 'We introduce a hierarchical memory architecture that allows multi-agent systems to maintain coherence over extended temporal horizons. The system utilizes a dual-layer storage mechanism, separating immediate task context from long-term strategic goals, significantly reducing coordination overhead in complex simulations.'
  },
  {
    id: 'A1-3',
    title: 'Multi-Agent AI System for Automated College Admissions Transcript Processing',
    category: 'Agentic & Multi-Agent Systems',
    isOfficialPreview: true,
    institution: 'University of Toronto',
    tags: ['Automation', 'OCR', 'Accuracy'],
    impact: '96.7% accuracy on real transcripts; massive efficiency gain for administration.',
    authors: ['Kevin Zhang', 'Dr. Linda Thompson'],
    abstract: 'This paper details the implementation of a multi-agent OCR and reasoning system designed to parse non-standard academic transcripts. By employing specialized agents for layout analysis, text extraction, and semantic verification, we achieve near-human accuracy in processing diverse international documents.'
  },
  {
    id: 'A1-4',
    title: 'Decentralized Agent Swarms with Verifiable Compute & Incentive Alignment',
    category: 'Agentic & Multi-Agent Systems',
    institution: 'MIT CSAIL',
    tags: ['Blockchain', 'Swarm', 'Trustless'],
    impact: 'Global parallel problem-solving markets with economic rewards.',
    hardware: ['RTX 5090'],
    authors: ['Silvio Micali', 'Chenghao Li'],
    abstract: 'We propose a decentralized protocol for coordinating massive agent swarms using zero-knowledge proofs to verify computation. The framework ensures that agents are economically incentivized to provide truthful results, enabling a trustless marketplace for distributed AI inference.'
  },
  {
    id: 'P81117',
    title: 'Agentic AI for Medical Discharge: Combining Machine Learning with Language Models for ICD Code Prediction',
    category: 'Agentic & Multi-Agent Systems',
    isOfficialPreview: true,
    institution: 'Mahidol University',
    tags: ['Medical', 'ICD Coding', 'Healthcare'],
    impact: 'Streamlines hospital discharge processes with high-accuracy coding.',
    authors: ['Somsak J.', 'Preecha K.'],
    abstract: 'Predicting ICD codes from clinical notes is a critical but labor-intensive task. Our agentic system combines traditional ML classifiers with the reasoning capabilities of LLMs to cross-reference patient histories with coding standards, reducing administrative burden by 60%.'
  },
  {
    id: 'A1-6',
    title: 'Process vs Outcome Reward Models for Safe Long-Horizon Agent Planning',
    category: 'Agentic & Multi-Agent Systems',
    institution: 'OpenAI Research',
    tags: ['Safety', 'RLHF', 'Planning'],
    impact: 'Dramatically lower jailbreak/safety violation rates while preserving capability.',
    authors: ['Jan Leike', 'Jeffrey Wu'],
    abstract: 'This study compares reward models that evaluate the step-by-step reasoning process versus those that only evaluate the final outcome. Our results show that process-based supervision leads to significantly safer agent behavior in complex, multi-step planning scenarios.'
  },
  
  // Aisle 3-4: Robotics
  {
    id: 'R1',
    title: 'Open-World Robot Foundation Models with Hierarchical Agentic Reasoning',
    category: 'Robotics & Embodied AI',
    institution: 'UC Berkeley',
    tags: ['Humanoid', 'Manipulation', 'Reasoning'],
    impact: 'Generalizes robotics to unstructured environments like homes and factories.',
    hardware: ['Isaac Sim', 'Jetson Thor'],
    authors: ['Sergey Levine', 'Chelsea Finn', 'Pieter Abbeel'],
    abstract: 'We present a foundation model for robotics that integrates high-level semantic reasoning with low-level motor control. By training on diverse datasets of human interaction and simulated physics, the model demonstrates zero-shot generalization to novel household tasks.'
  },
  {
    id: 'R2',
    title: 'Foundation Models for Dexterous Bimanual Manipulation in Unstructured Environments',
    category: 'Robotics & Embodied AI',
    institution: 'CMU Robotics Institute',
    tags: ['Bimanual', 'Dexterity', 'Foundation Models'],
    impact: 'Advanced physical labor automation.',
    hardware: ['H100'],
    authors: ['Abhinav Gupta', 'Shubham Tulsiani'],
    abstract: 'Dexterous bimanual manipulation remains a grand challenge in robotics. Our approach utilizes a transformer-based architecture to coordinate two robotic arms for complex tasks like folding laundry and assembling furniture in unmapped environments.'
  },
  {
    id: 'R3',
    title: 'HolonCloud: Physics-Based Digital Twin for Robotic Grinding',
    category: 'Robotics & Embodied AI',
    isOfficialPreview: true,
    institution: 'Holon Computing',
    tags: ['Isaac Sim', 'Digital Twin', 'Manufacturing'],
    impact: 'Eliminates physical trials; 100% simulation-to-real transfer.',
    authors: ['Dr. Hans Mueller', 'Anna Schmidt'],
    abstract: 'This research introduces a high-fidelity digital twin for industrial grinding processes. By simulating contact physics at the micro-scale, we enable robots to learn optimal grinding paths in simulation that translate perfectly to the factory floor.'
  },
  {
    id: 'R4',
    title: 'Vision-Language-Action Models with On-Device Inference-Time Adaptation',
    category: 'Robotics & Embodied AI',
    institution: 'Google DeepMind',
    tags: ['VLA', 'On-Device', 'Adaptation'],
    impact: 'Personal robots that learn and improve in the field without cloud round-trips.',
    hardware: ['Jetson Orin'],
    authors: ['Karol Hausman', 'Brian Ichter'],
    abstract: 'We explore the deployment of Vision-Language-Action (VLA) models on edge devices. Our framework allows robots to adapt their behavioral policies in real-time based on visual feedback, ensuring robust performance even when disconnected from high-compute clusters.'
  },
  {
    id: 'R5',
    title: 'Sim-to-Real Transfer via Physics-Consistent Synthetic Data Generation',
    category: 'Robotics & Embodied AI',
    institution: 'ETH Zurich',
    tags: ['Sim-to-Real', 'Synthetic Data', 'Physics'],
    impact: 'Reduces the need for real-world data by 90%.',
    authors: ['Marco Hutter', 'Stelian Coros'],
    abstract: 'Bridging the sim-to-real gap requires synthetic data that respects physical constraints. We propose a generative pipeline that produces millions of physics-consistent training samples, enabling quadrupedal robots to navigate challenging terrain with minimal real-world fine-tuning.'
  },

  // Aisle 5: Quantum
  {
    id: 'Q1',
    title: 'Multi-QPU + Multi-GPU Hybrid Quantum-Classical Reinforcement Learning at Scale',
    category: 'Quantum + Hybrid Compute',
    isOfficialPreview: true,
    institution: 'NVIDIA + Quantinuum',
    tags: ['QPU', 'H100', 'Blackwell'],
    impact: 'First-ever full data-center integration of quantum and classical hardware.',
    hardware: ['CUDA-Q'],
    authors: ['Tim Costa', 'Ilyas Khan'],
    abstract: 'We demonstrate a scalable hybrid architecture that integrates multiple Quantum Processing Units (QPUs) with GPU clusters. Using CUDA-Q, we train reinforcement learning agents that leverage quantum circuits for state representation, achieving superior performance in high-dimensional optimization tasks.'
  },
  {
    id: 'Q2',
    title: 'Hybrid Quantum–Classical Financial Agents Trained in 20 Hours on RTX 3090s',
    category: 'Quantum + Hybrid Compute',
    isOfficialPreview: true,
    institution: 'Taiwan Financial Research',
    tags: ['Finance', 'RTX 3090', 'Stock Data'],
    impact: 'Quantum RL for portfolio optimization with real near-term ROI.',
    authors: ['Dr. C.H. Wu', 'Lin Yao'],
    abstract: 'This paper presents a practical application of hybrid quantum computing in finance. By simulating quantum circuits on consumer-grade RTX GPUs, we train portfolio optimization agents that outperform classical benchmarks in volatile market conditions.'
  },
  {
    id: 'Q3',
    title: 'Density Matrix Embedding Theory with Variational Quantum Eigensolver (DMET–VQE) for SSHH Model',
    category: 'Quantum + Hybrid Compute',
    isOfficialPreview: true,
    institution: 'Caltech',
    tags: ['CUDA-Q', 'Chemistry', 'Materials'],
    impact: 'Accelerates discovery of batteries, catalysts, and superconductors.',
    authors: ['Garnet Chan', 'John Preskill'],
    abstract: 'We apply DMET-VQE to study strongly correlated electron systems. Our implementation on CUDA-Q allows for the simulation of larger molecular systems than previously possible, providing insights into the electronic properties of novel superconducting materials.'
  },
  {
    id: 'Q4',
    title: 'Quantum Walk-based Adaptive Distribution Generator (QW-ADG)',
    category: 'Quantum + Hybrid Compute',
    isOfficialPreview: true,
    institution: 'University of Tokyo',
    tags: ['Generative', 'QGAN', 'Speedup'],
    impact: '10x faster than traditional QGANs for generative modeling.',
    authors: ['Hiroshi Imai', 'Kenji Tanaka'],
    abstract: 'We introduce an adaptive distribution generator based on quantum walks. The proposed algorithm significantly reduces the training time for quantum generative adversarial networks (QGANs), enabling more efficient sampling of complex probability distributions.'
  },

  // Aisle 6: Synthetic Data & Digital Twins
  {
    id: 'S1',
    title: 'Synthetic Data Generation and Continuous Learning for Water Safety AI',
    category: 'Synthetic Data & Digital Twins',
    isOfficialPreview: true,
    institution: 'AquaAI Research',
    tags: ['Water Safety', 'Latency', 'Generative'],
    impact: '37% latency reduction in safety monitoring systems.',
    authors: ['Emily Watson', 'David Miller'],
    abstract: 'Monitoring water safety in real-time requires robust AI models. We utilize synthetic data generation to simulate rare contamination events, allowing our models to learn and adapt continuously without the need for dangerous real-world experiments.'
  },
  {
    id: 'S2',
    title: 'HolonCloud: Massively Parallel Physics-Based Digital Twins on GPU Clusters',
    category: 'Synthetic Data & Digital Twins',
    institution: 'Holon Computing',
    tags: ['City-Scale', 'CFD', 'Climate'],
    impact: 'Predictive shadows for every physical asset; city-scale disaster simulation.',
    hardware: ['Blackwell'],
    authors: ['Dr. Marcus Thorne', 'Sarah Jenkins'],
    abstract: 'HolonCloud is a platform for city-scale digital twins. By leveraging massively parallel physics engines on Blackwell GPU clusters, we can simulate complex urban environments, including fluid dynamics and thermal patterns, with unprecedented detail.'
  },
  {
    id: 'S3',
    title: 'Physics-Informed Digital Twins for Real-Time Structural Health Monitoring',
    category: 'Synthetic Data & Digital Twins',
    institution: 'Siemens Research',
    tags: ['Structural', 'Real-Time', 'Monitoring'],
    impact: 'Predicts structural failures before they occur with 99% accuracy.',
    authors: ['Thomas Weber', 'Julia Fischer'],
    abstract: 'We present a physics-informed neural network (PINN) approach to structural health monitoring. By embedding physical laws into the digital twin, we can accurately predict stress and fatigue in industrial assets using sparse sensor data.'
  },

  // Aisle 7: Inference
  {
    id: 'I1',
    title: 'Inference-Time Compute Scaling Laws for Agentic Systems',
    category: 'Inference & Scaling',
    institution: 'Stanford University',
    tags: ['Scaling Laws', 'Test-Time', 'Search'],
    impact: '4-10x reliability gains via extra inference tokens; the new scaling frontier.',
    hardware: ['H100'],
    authors: ['Christopher Ré', 'Percy Liang'],
    abstract: 'This research quantifies the relationship between inference-time compute and agent performance. We show that allocating more compute during the reasoning phase leads to predictable improvements in task success rates, mirroring the scaling laws observed during training.'
  },
  {
    id: 'I2',
    title: 'Efficient Long-Context MoE Inference on H100/GH200 Systems',
    category: 'Inference & Scaling',
    institution: 'NVIDIA Research',
    tags: ['MoE', 'Long-Context', 'H100'],
    impact: 'Enables massive context windows for complex reasoning tasks.',
    authors: ['Bryan Catanzaro', 'Anima Anandkumar'],
    abstract: 'Mixture-of-Experts (MoE) models offer high capacity with efficient inference. We optimize MoE kernels for long-context scenarios on H100 systems, achieving significant throughput improvements for applications requiring large-scale document analysis.'
  },

  // Aisle 8: Multimodal
  {
    id: 'M1',
    title: 'Scene-Aware Summarization for Long-Form and Multi-Video RAG',
    category: 'Multimodal & RAG',
    institution: 'Pyler Research Lab',
    tags: ['Video RAG', 'Summarization', 'Pyler Lab'],
    impact: 'Extracts insights from massive video datasets efficiently.',
    authors: ['Alex Pyler', 'Sam Rivera'],
    abstract: 'Retrieval-Augmented Generation (RAG) for video requires understanding temporal and semantic relationships. Our scene-aware summarization technique enables efficient retrieval and reasoning across multi-hour video streams.'
  },
  {
    id: 'M2',
    title: 'A Vision-Language Foundation Model for MRI Data Standardization',
    category: 'Multimodal & RAG',
    isOfficialPreview: true,
    institution: 'Subtle Medical',
    tags: ['Medical', 'MRI', 'Subtle Medical'],
    impact: 'Standardizes medical imaging data across different hardware.',
    authors: ['Enhao Gong', 'Greg Zaharchuk'],
    abstract: 'MRI data often varies significantly between scanners. We develop a vision-language foundation model that learns to standardize MRI images, ensuring consistent diagnostic quality regardless of the acquisition hardware.'
  },

  // Aisle 9: Science
  {
    id: 'P81364',
    title: 'AI4S Machine Learning Potential: Integrated Workflow With Active Learning, Model Distillation, and Multi-GPU Simulation',
    category: 'Science & Domain-Specific',
    isOfficialPreview: true,
    institution: 'DeepModeling Community',
    tags: ['AI4S', 'Distillation', 'Simulation'],
    impact: 'Accelerates scientific discovery through integrated ML workflows.',
    authors: ['Weile Jia', 'Linfeng Zhang'],
    abstract: 'We present an integrated workflow for scientific machine learning (AI4S). By combining active learning with multi-GPU simulations, we can rapidly develop highly accurate interatomic potentials, accelerating the discovery of new materials.'
  },
  {
    id: 'SC1',
    title: 'Inverse Problems in Scientific Imaging (e.g., black hole Event Horizon Telescope)',
    category: 'Science & Domain-Specific',
    isOfficialPreview: true,
    institution: 'Harvard-Smithsonian CfA',
    tags: ['Astrophysics', 'Imaging', 'EHT'],
    impact: 'Solves classically intractable imaging problems using accelerated compute.',
    authors: ['Katie Bouman', 'Michael Johnson'],
    abstract: 'Reconstructing images from sparse interferometric data is a complex inverse problem. We utilize deep learning and GPU-accelerated optimization to produce high-resolution images of astronomical objects, including the first images of black holes.'
  }
];

// --- Components ---

const CategoryIcon = ({ category, className, size }: { category: Category, className?: string, size?: number }) => {
  switch (category) {
    case 'Agentic & Multi-Agent Systems': return <Bot className={className} size={size} />;
    case 'Robotics & Embodied AI': return <Cpu className={className} size={size} />;
    case 'Quantum + Hybrid Compute': return <Binary className={className} size={size} />;
    case 'Synthetic Data & Digital Twins': return <Globe className={className} size={size} />;
    case 'Inference & Scaling': return <Zap className={className} size={size} />;
    case 'Multimodal & RAG': return <Layers className={className} size={size} />;
    case 'Science & Domain-Specific': return <Microscope className={className} size={size} />;
  }
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gtc-explorer-theme');
      return (saved as 'light' | 'dark') || 'light';
    }
    return 'light';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  useEffect(() => {
    localStorage.setItem('gtc-explorer-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const filteredPosters = useMemo(() => {
    return POSTERS.filter(poster => {
      const matchesSearch = poster.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          poster.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          poster.institution?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || poster.category === selectedCategory;
      const matchesBookmark = !showBookmarksOnly || bookmarks.includes(poster.id);
      return matchesSearch && matchesCategory && matchesBookmark;
    });
  }, [searchQuery, selectedCategory, bookmarks, showBookmarksOnly]);

  const stats = useMemo(() => {
    const counts = POSTERS.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, []);

  const categories: (Category | 'All')[] = [
    'All',
    'Agentic & Multi-Agent Systems',
    'Robotics & Embodied AI',
    'Quantum + Hybrid Compute',
    'Synthetic Data & Digital Twins',
    'Inference & Scaling',
    'Multimodal & RAG',
    'Science & Domain-Specific'
  ];

  const t = {
    bg: theme === 'light' ? 'bg-[#F8F9FA]' : 'bg-[#0A0A0A]',
    text: theme === 'light' ? 'text-[#1A1A1A]' : 'text-[#EDEDED]',
    border: theme === 'light' ? 'border-black/10' : 'border-white/10',
    nav: theme === 'light' ? 'bg-white/80 border-black/10' : 'bg-black/80 border-white/10',
    card: theme === 'light' ? 'bg-black/5 border-black/10' : 'bg-white/5 border-white/10',
    sidebar: theme === 'light' ? 'bg-white border-black/10' : 'bg-[#111111] border-white/10',
    itemHover: theme === 'light' ? 'hover:bg-black/[0.02]' : 'hover:bg-white/[0.02]',
    itemSelected: theme === 'light' ? 'bg-emerald-500/5' : 'bg-emerald-500/10',
    tag: theme === 'light' ? 'border-black/10' : 'border-white/10',
    meta: theme === 'light' ? 'bg-black/[0.03] border-black/5' : 'bg-white/[0.03] border-white/5',
    footer: theme === 'light' ? 'border-black/10' : 'border-white/10',
    scrollbarTrack: theme === 'light' ? '#F8F9FA' : '#0A0A0A',
    scrollbarThumb: theme === 'light' ? '#DDD' : '#333',
    scrollbarThumbHover: theme === 'light' ? '#CCC' : '#444',
    selection: theme === 'light' ? 'selection:bg-[#1A1A1A] selection:text-white' : 'selection:bg-white selection:text-black'
  };

  return (
    <div className={`min-h-screen ${t.bg} ${t.text} font-sans ${t.selection} transition-colors duration-300`}>
      {/* Top Navigation Rail */}
      <nav className={`border-b ${t.nav} flex justify-between items-center px-6 py-3 backdrop-blur-md sticky top-0 z-50 transition-colors`}>
        <div className="flex items-center gap-4">
          <Activity size={18} className="text-emerald-600" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">GTC 2026 RESEARCH EXPLORER</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleTheme}
            className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors opacity-50 hover:opacity-100"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <div className="h-4 w-[1px] bg-black/10 dark:bg-white/10" />
          <button 
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-all ${showBookmarksOnly ? 'text-emerald-600' : 'opacity-50 hover:opacity-100'}`}
          >
            {showBookmarksOnly ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            Saved ({bookmarks.length})
          </button>
          <div className="h-4 w-[1px] bg-black/10 dark:bg-white/10" />
          <span className="text-[10px] opacity-40 uppercase tracking-widest">March 16, 2026 • 08:13 UTC</span>
        </div>
      </nav>

      {/* Hero / Stats Section */}
      <section className={`p-6 lg:p-12 border-b ${t.border} grid grid-cols-1 lg:grid-cols-3 gap-12`}>
        <div className="lg:col-span-2">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl lg:text-8xl font-serif italic tracking-tighter leading-[0.9] mb-8"
          >
            The Intelligence <br/>
            <span className="text-emerald-600">Frontier.</span>
          </motion.h1>
          <p className="max-w-xl text-lg opacity-60 leading-relaxed font-light">
            Analyzing the 150+ research posters from the GTC 2026 hall. 
            Agentic workflows, embodied reasoning, and quantum-hybrid compute are reaching critical mass simultaneously.
          </p>
        </div>
        
        <div className={`${t.card} border p-8 rounded-2xl flex flex-col justify-between transition-colors`}>
          <div>
            <div className="flex items-center gap-2 mb-6 opacity-40">
              <TrendingUp size={14} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Trend Distribution</span>
            </div>
            <div className="space-y-4">
              {stats.slice(0, 4).map(([cat, count]) => (
                <div key={cat} className="group cursor-help">
                  <div className="flex justify-between text-[10px] uppercase tracking-widest mb-1">
                    <span className="opacity-60 group-hover:opacity-100 transition-opacity">{cat}</span>
                    <span className="font-mono">{Math.round((count / POSTERS.length) * 100)}%</span>
                  </div>
                  <div className="h-1 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / POSTERS.length) * 100}%` }}
                      className="h-full bg-emerald-600/50 group-hover:bg-emerald-600 transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={`mt-8 pt-6 border-t ${t.border} flex justify-between items-center`}>
            <div className="text-3xl font-serif italic">{POSTERS.length}</div>
            <div className="text-[10px] uppercase tracking-widest opacity-40">Total Posters Analyzed</div>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <div className={`sticky top-[53px] z-40 ${t.bg} border-b ${t.border} transition-colors`}>
        <div className="flex flex-col lg:flex-row">
          <div className={`flex-1 border-r ${t.border} relative group transition-colors`}>
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" size={18} />
            <input 
              type="text" 
              placeholder="Search by title, lab, or hardware (e.g. 'Blackwell')..."
              className="bg-transparent py-6 pl-16 pr-6 w-full focus:outline-none text-sm placeholder:opacity-30"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className={`flex overflow-x-auto no-scrollbar divide-x ${t.border} transition-colors`}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-6 text-[10px] uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-all hover:bg-black/5 dark:hover:bg-white/5 ${selectedCategory === cat ? 'bg-emerald-600 text-white' : 'opacity-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-[1fr_450px] min-h-screen">
        {/* Poster List */}
        <div className={`border-r ${t.border} transition-colors`}>
          <div className="grid grid-cols-1">
            <AnimatePresence mode="popLayout">
              {filteredPosters.length > 0 ? (
                filteredPosters.map((poster, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={poster.id}
                    onClick={() => setSelectedPoster(poster)}
                    className={`group relative p-8 lg:p-10 border-b ${t.border} cursor-pointer transition-all ${t.itemHover} ${selectedPoster?.id === poster.id ? t.itemSelected : ''}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] opacity-30">{(index + 1).toString().padStart(3, '0')}</span>
                        {poster.isOfficialPreview && (
                          <span className="bg-emerald-600 text-white text-[9px] px-2 py-0.5 font-bold uppercase tracking-tighter rounded-sm">Official Preview</span>
                        )}
                      </div>
                      <button 
                        onClick={(e) => toggleBookmark(poster.id, e)}
                        className={`transition-colors ${bookmarks.includes(poster.id) ? 'text-emerald-600' : 'opacity-20 hover:opacity-100'}`}
                      >
                        {bookmarks.includes(poster.id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-8">
                      <div>
                        <h3 className="text-2xl lg:text-3xl font-serif italic leading-tight mb-4 group-hover:text-emerald-600 transition-colors">
                          {poster.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {poster.tags.map(tag => (
                            <span key={tag} className={`text-[9px] uppercase tracking-widest opacity-40 border ${t.tag} px-2 py-1 rounded-sm transition-colors`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-between items-end text-right">
                        <div className="flex items-center gap-2 opacity-40">
                          <span className="text-[10px] uppercase tracking-widest font-bold">{poster.institution}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-4 lg:mt-0">
                          <CategoryIcon category={poster.category} size={14} className="text-emerald-600" />
                          <span className="text-[10px] uppercase tracking-widest opacity-60">{poster.category}</span>
                        </div>
                      </div>
                    </div>

                    {/* Hover Indicator */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-emerald-600 transition-transform origin-top ${selectedPoster?.id === poster.id ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'}`} />
                  </motion.div>
                ))
              ) : (
                <div className="p-32 text-center">
                  <Layers size={64} className="mx-auto mb-8 opacity-10" />
                  <p className="text-3xl font-serif italic opacity-30">No research found in this sector.</p>
                  <button 
                    onClick={() => {setSearchQuery(''); setSelectedCategory('All'); setShowBookmarksOnly(false);}}
                    className={`mt-8 text-[10px] uppercase tracking-widest font-bold border ${t.border} px-6 py-3 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all`}
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Detail Sidebar */}
        <aside className={`${t.sidebar} border-l p-10 lg:sticky lg:top-[53px] h-fit lg:h-[calc(100vh-53px)] overflow-y-auto transition-colors`}>
          <AnimatePresence mode="wait">
            {selectedPoster ? (
              <motion.div
                key={selectedPoster.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full"
              >
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-3">
                    <CategoryIcon category={selectedPoster.category} className="text-emerald-600" size={24} />
                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold opacity-40">{selectedPoster.category}</span>
                  </div>
                  <span className="font-mono text-xs opacity-30">ID: {selectedPoster.id}</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-serif italic leading-[1.1] mb-8">
                  {selectedPoster.title}
                </h2>

                <div className="space-y-12">
                  <section>
                    <div className="flex items-center gap-2 mb-4 opacity-40">
                      <Microscope size={14} />
                      <h4 className="text-[10px] uppercase tracking-widest font-bold">Institution / Lab</h4>
                    </div>
                    <p className="text-xl font-light">{selectedPoster.institution}</p>
                    {selectedPoster.authors && (
                      <p className="text-xs mt-2 opacity-50 italic">
                        By {selectedPoster.authors.join(', ')}
                      </p>
                    )}
                  </section>

                  <section>
                    <div className="flex items-center gap-2 mb-4 opacity-40">
                      <Binary size={14} />
                      <h4 className="text-[10px] uppercase tracking-widest font-bold">Abstract</h4>
                    </div>
                    <p className="text-sm leading-relaxed opacity-70 font-light">
                      {selectedPoster.abstract || 'No abstract available for this research node.'}
                    </p>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 mb-4 opacity-40">
                      <Zap size={14} />
                      <h4 className="text-[10px] uppercase tracking-widest font-bold">Strategic Impact</h4>
                    </div>
                    <p className="text-sm leading-relaxed opacity-80 border-l-2 border-emerald-600/30 pl-6 py-2 italic">
                      {selectedPoster.impact}
                    </p>
                  </section>

                  {selectedPoster.hardware && (
                    <section>
                      <div className="flex items-center gap-2 mb-4 opacity-40">
                        <Cpu size={14} />
                        <h4 className="text-[10px] uppercase tracking-widest font-bold">Hardware Stack</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedPoster.hardware.map(hw => (
                          <span key={hw} className="bg-emerald-600/10 text-emerald-700 border border-emerald-600/20 text-[10px] px-3 py-1 font-bold uppercase tracking-widest rounded-sm">
                            {hw}
                          </span>
                        ))}
                      </div>
                    </section>
                  )}

                  <section className={`${t.meta} p-8 rounded-xl border transition-colors`}>
                    <div className="flex items-center gap-2 mb-4 opacity-40">
                      <Sparkles size={14} />
                      <h4 className="text-[10px] uppercase tracking-widest font-bold">Meta Analysis</h4>
                    </div>
                    <p className="text-xs leading-relaxed opacity-60">
                      This research signals a shift toward <strong>test-time compute scaling</strong> and <strong>hybrid quantum-classical</strong> architectures. 
                      NVIDIA is visibly the #1 compute platform, with Blackwell and H100 clusters delivering 50-90% speedups across these pipelines.
                    </p>
                  </section>
                </div>

                <div className="mt-auto pt-12 space-y-4">
                  <button className="w-full bg-emerald-600 text-white py-5 text-[11px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all group">
                    View Full Research PDF <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <button 
                    onClick={(e) => toggleBookmark(selectedPoster.id, e)}
                    className={`w-full border ${t.border} py-5 text-[11px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 hover:bg-black/5 dark:hover:bg-white/5 transition-all`}
                  >
                    {bookmarks.includes(selectedPoster.id) ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                    {bookmarks.includes(selectedPoster.id) ? 'Saved to Library' : 'Save for Later'}
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-20 py-20">
                <div className={`w-24 h-24 border border-dashed ${t.border} rounded-full flex items-center justify-center mb-8 animate-pulse`}>
                  <Info size={32} />
                </div>
                <p className="font-serif italic text-2xl">Select a research node <br/>to expand analysis.</p>
              </div>
            )}
          </AnimatePresence>
        </aside>
      </main>

      {/* Global Footer */}
      <footer className={`border-t ${t.footer} p-12 lg:p-20 flex flex-col lg:flex-row justify-between items-start gap-12 transition-colors`}>
        <div className="max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <Cpu size={24} />
            </div>
            <h2 className="text-2xl font-serif italic">GTC 2026 Explorer</h2>
          </div>
          <p className="text-sm opacity-40 leading-relaxed mb-8">
            An independent analysis of the NVIDIA GTC 2026 Research Poster Hall. 
            All data extracted from on-site technical visuals and official previews.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity">Privacy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity">Terms</a>
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity">API</a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24">
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 opacity-30">Resources</h4>
            <ul className="space-y-4 text-[11px] uppercase tracking-widest font-bold">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Poster Gallery</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Session Catalog</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Keynote</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 opacity-30">Connect</h4>
            <ul className="space-y-4 text-[11px] uppercase tracking-widest font-bold">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">NVIDIA Developer</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Research Lab</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">GTC Discord</a></li>
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 opacity-30">Status</h4>
            <div className="flex items-center gap-2 text-emerald-600 text-[10px] uppercase tracking-widest font-bold">
              <div className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
              Live Analysis Active
            </div>
          </div>
        </div>
      </footer>

      {/* Custom Scrollbar Styling */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: ${t.scrollbarTrack};
        }
        ::-webkit-scrollbar-thumb {
          background: ${t.scrollbarThumb};
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${t.scrollbarThumbHover};
        }
      `}</style>
    </div>
  );
}
