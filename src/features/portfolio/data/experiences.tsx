import {
  BriefcaseBusinessIcon,
  CodeXmlIcon,
  GraduationCapIcon,
  LightbulbIcon,
} from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "fast-nuces",
    companyName: "FAST-NUCES",
    companyIcon: <GraduationCapIcon strokeWidth={1.8} />,
    companyWebsite: "https://khi.nu.edu.pk",
    location: "Karachi, Pakistan",
    locationType: "Hybrid",
    positions: [
      {
        id: "sta",
        title: "Student Teaching Assistant",
        employmentPeriod: {
          start: "01.2025",
        },
        employmentType: "Part-time",
        icon: <GraduationCapIcon />,
        description: `Serving as a **Student Teaching Assistant** across six core Computer Science courses, supporting faculty with tutorials, lab evaluations, assignment and exam grading, and term project & SRS reviews.

**Courses Assisted:**
- **Design & Analysis of Algorithms** — Fall '26 *(Sir Kamran Ali)*
- **Software Engineering** — Fall '26 *(Ms. Muntaha)*
- **Data Structures** — Fall '25 *(Sir Basit Ali)*
- **Discrete Structures** — Fall '25 *(Dr. Nouman Durrani)*
- **Digital Logic Design** — Spring '25 *(Ms. Rabia Tabassum)*
- **Computing Ethics & Professional Practices** — Spring '25 *(Ms. Wajeeha Raheeq)*`,
        skills: [
          "Algorithms",
          "Dynamic Programming",
          "Data Structures",
          "C++",
          "Discrete Mathematics",
          "Graph Theory",
          "Software Engineering",
          "Agile Methodologies",
          "UML",
          "Digital Logic Design",
          "Computing Ethics",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
]

export const VOLUNTEERING: Experience[] = [
  {
    id: "mission-meow",
    companyName: "Mission Meow",
    companyIcon: <LightbulbIcon strokeWidth={1.8} />,
    companyWebsite: "https://www.instagram.com/mission_meoww/",
    location: "Karachi, Pakistan",
    locationType: "Hybrid",
    positions: [
      {
        id: "1",
        title: "Co-Founder",
        employmentPeriod: {
          start: "03.2026",
        },
        employmentType: "Part-time",
        description: `Community-driven initiative feeding and supporting stray cats in Karachi neighborhoods. Coordinate weekend feeding drives, manage volunteers, and run the initiative's online presence to raise awareness about urban stray animal welfare.`,
        icon: <LightbulbIcon />,
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "ml-toppers",
    companyName: "ML Toppers",
    companyIcon: <BriefcaseBusinessIcon strokeWidth={1.8} />,
    location: "Karachi, Pakistan",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Machine Learning Mentor",
        employmentPeriod: {
          start: "06.2025",
          end: "08.2025",
        },
        employmentType: "Volunteering",
        description: `Co-founded a student-led free ML learning initiative during summer break. Taught Advanced Python, NumPy, Pandas, and Scikit-learn through peer-driven learning with structured assignments via Google Classroom.`,
        icon: <CodeXmlIcon />,
        skills: [
          "Python",
          "NumPy",
          "Pandas",
          "Scikit-learn",
          "Machine Learning",
        ],
      },
    ],
  },
]
