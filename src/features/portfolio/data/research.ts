export type ResearchPaper = {
  id: string
  title: string
  badge?: string
  referenceLink?: string
  venue?: string
  supervisors?: string[]
  collaborators?: string[]
  period: {
    start: string
    end?: string
  }
  skills: string[]
  description: string
  isExpanded?: boolean
}

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "hcc-cross-modality",
    title: "HCC Cross-Modality Detection",
    badge: "Target ISBI / IPMI 2027",
    venue: "Targeting ISBI / IPMI 2027",
    collaborators: [
      "Dr. Shaheer U. Saeed (Queen Mary University of London, formerly UCL)",
    ],
    period: {
      start: "2026",
    },
    skills: [
      "3D Deep Learning",
      "Domain Adaptation",
      "Reinforcement Learning",
      "CT & MRI Imaging",
      "PyTorch",
    ],
    description: `Cross-modality deep learning pipeline detecting hepatocellular carcinoma (HCC) in intra-operative CT when tumours are only clearly visible on pre-operative MRI. Leverages domain adaptation and SPARS reinforcement learning for weakly supervised lesion localisation without pixel-level annotations. Ongoing research in collaboration with Dr. Shaheer U. Saeed (Queen Mary University of London, formerly UCL).`,
    isExpanded: true,
  },
  {
    id: "prostate-cancer-segmentation-fyp",
    title: "Weakly Supervised Prostate MRI Segmentation (FYP)",
    badge: "Final Year Project (FYP)",
    venue: "Undergraduate Thesis & Research",
    supervisors: [
      "Dr. Anum Qureshi (Internal Supervisor, FAST-NUCES)",
      "Dr. Shaheer U. Saeed (External Supervisor, QMUL / UCL)",
    ],
    period: {
      start: "2026",
    },
    skills: [
      "Reinforcement Learning",
      "Reward Shaping",
      "Prostate MRI (PI-CAI)",
      "Medical Image Analysis",
      "PyTorch",
    ],
    description: `Weakly supervised RL system for prostate cancer MRI segmentation using only scan-level labels instead of manual radiologist annotations. Modifies the Competing for Pixels framework with anatomy- and uncertainty-aware reward shaping for improved exploration in complex transition zones. Supervised by Dr. Anum Qureshi (FAST-NUCES) and Dr. Shaheer U. Saeed (QMUL / UCL).`,
    isExpanded: false,
  },
]
