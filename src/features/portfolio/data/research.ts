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
    title:
      "Reinforcing intra-operative tumour localisation with weak supervision from pre-operative appearances",
    badge: "First-author preprint · Under review",
    referenceLink: "https://arxiv.org/abs/2610.31253",
    collaborators: [
      "Ali Sharjeel",
      "Sri Atluri",
      "Miao Zhao",
      "Caroline Roney",
      "Eirini Marouli",
      "Shaheer U. Saeed",
    ],
    period: { start: "2026" },
    skills: [
      "3D Computer Vision",
      "Weak Supervision",
      "Domain Adaptation",
      "Reinforcement Learning",
      "PyTorch",
    ],
    description: `I led the study design, implementation, and experiments in collaboration with researchers at Queen Mary University of London. A tumour-presence classifier trained on pre-operative MRI guides a reinforcement learning agent that searches 3D volumes for hepatocellular carcinoma (HCC). We compared direct transfer to intra-operative CT, few-shot adaptation, and CT-to-synthetic-MRI transfer with an unpaired CycleGAN. Synthetic transfer performed best among the tested approaches on an external HCC cohort, without using paired MRI–CT scans for training.

[Read the arXiv preprint](https://arxiv.org/abs/2610.31253) · [View the research code](https://github.com/SidhartSami/cross-modality-weak-supervision)`,
    isExpanded: true,
  },
  {
    id: "prostate-cancer-segmentation-fyp",
    title: "Weakly supervised 3D prostate cancer segmentation",
    badge: "Final-year project · In progress",
    supervisors: [
      "Dr. Anam Qureshi (FAST-NUCES)",
      "Dr. Shaheer U. Saeed (Queen Mary University of London)",
    ],
    period: { start: "2026" },
    skills: [
      "3D Segmentation",
      "Weak Supervision",
      "Reinforcement Learning",
      "Anatomical Priors",
      "PyTorch",
    ],
    description: `My final-year project compares two weakly supervised approaches to segmenting prostate cancer lesions in 3D MRI using PI-CAI and PROMIS.

- **Reinforcement learning:** A slice-level approach adapted from Competing for Pixels uses anatomy- and uncertainty-aware rewards to guide the agent.
- **Anatomy-guided segmentation:** A separate non-RL pipeline incorporates anatomical and biophysical priors into lesion segmentation.

Both pipelines are under development.`,
  },
]
