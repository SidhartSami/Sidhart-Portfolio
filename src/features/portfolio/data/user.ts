import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Sidhart",
  lastName: "Sami",
  displayName: "Sidhart Sami",
  username: "SidhartSami",
  gender: "male",
  pronouns: "he/him",
  bio: "AI researcher and engineer working across computer vision, machine learning, and AI engineering.",
  flipSentences: [
    "AI researcher and engineer.",
    "Computer vision, machine learning, and AI engineering.",
    "Computer Science at FAST-NUCES Karachi, Class of 2027.",
    "First-author research on cross-modality tumour localisation.",
  ],
  address: "Karachi, Pakistan",
  phoneNumberB64: "KzkyIDMzMCAyMzkwMzMw", // +92 330 2390330
  emailB64: "c2lkaGFydC5zYW1pci5wdW5qYWJpQGdtYWlsLmNvbQ==", // base64 encoded sidhart.samir.punjabi@gmail.com
  website: "https://sidhartsami.dev",
  jobTitle:
    "AI Researcher | Computer Vision & Machine Learning | AI Engineering",
  jobs: [
    {
      title: "Pursuing Bachelors",
      company: "FAST NUCES",
      website: "https://www.nu.edu.pk",
      experienceId: "fast-nuces",
    },
  ],
  about: `- I’m Sidhart Sami, an AI researcher and engineer studying Computer Science at FAST-NUCES Karachi (Class of 2027). I’m interested in computer vision, weakly supervised learning, and how well models transfer to new datasets and imaging modalities.
- I’m the first author of a [preprint on cross-modality tumour localisation](https://arxiv.org/abs/2610.31253), currently under review. The work uses weak supervision and reinforcement learning to transfer cues from pre-operative MRI to intra-operative CT. See my [Google Scholar](https://scholar.google.com/citations?hl=en&user=YC6W2KEAAAAJ) profile.
- I’m interested in research and AI engineering roles after graduation and plan to pursue graduate study in 2028.`,
  avatar: "/me.jpg",
  avatarVariants: {
    lightOff: "/me.jpg",
    lightOn: "/me.jpg",
    darkOff: "/me.jpg",
    darkOn: "/me.jpg",
  },
  ogImage:
    "/og/simple?title=Sidhart+Sami&description=AI+Researcher+%7C+Computer+Vision+%26+Machine+Learning+%7C+AI+Engineering",
  namePronunciationUrl: "/pronounce.mp3",
  timeZone: "Asia/Karachi",
  keywords: [
    "Sidhart Sami",
    "Sidhart",
    "Sami",
    "SidhartSami",
    "Sidhart Sami Portfolio",
    "AI Engineer",
    "AI Engineering",
    "AI Researcher",
    "Machine Learning Engineer",
    "Deep Learning",
    "Medical Imaging AI",
    "Agentic AI",
    "Computer Vision",
    "Reinforcement Learning",
    "Weakly Supervised Learning",
    "HCC Cross-Modality Tumour Localisation",
    "Prostate Cancer MRI Segmentation",
    "FAST-NUCES",
    "FAST NUCES Karachi",
    "Computer Science FAST NUCES",
    "ACM Coder's Cup '26",
    "AI Hackathon Runner-Up",
    "Google AI Seekho Winner",
    "NASCON 3MT Merit List",
    "Google Scholar",
    "LumenPath",
    "Burst Download Manager",
    "TypeScript",
    "Python Developer",
    "Software Engineer Pakistan",
  ],
  dateCreated: "2024-01-01",
}
