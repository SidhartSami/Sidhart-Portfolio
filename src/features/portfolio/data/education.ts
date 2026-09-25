import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "fast-nuces",
    school:
      "FAST NUCES (National University of Computer and Emerging Sciences)",
    degree: "Bachelor of Science",
    fieldOfStudy: "Computer Science",
    period: {
      start: "08.2023",
      end: "06.2027",
    },
    description: `- Currently studying for a Bachelor of Science in Computer Science (2023 – 2027).
- Core coursework in Data Structures & Algorithms, OOP, Database Systems, Software Engineering, and Machine Learning.
- Academic achievements & honors:
  - Dean's List — Fall 2026 (GPA: 3.63)`,
    skills: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Database Systems",
      "Software Engineering",
      "Machine Learning",
    ],
    isExpanded: true,
  },
]
