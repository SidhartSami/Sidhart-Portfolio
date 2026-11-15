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
        description: `Teaching assistant across six courses, supporting instructors with tutorials, grading, and project reviews.

- **Design & Analysis of Algorithms** (Fall 2026) — *Instructor: Sir Kamran Ali*
  - Mentor students in complexity analysis, divide-and-conquer, greedy techniques, dynamic programming, and graph algorithms; run tutorials and evaluate assignments.
- **Software Engineering** (Fall 2026) — *Instructor: Ms. Muntaha*
  - Guide student teams through Agile/Scrum sprints, requirements engineering, design patterns, and UML; review SRS documents and sprint deliverables.
- **Data Structures** (Fall 2025) — *Instructor: Sir Basit Ali*
  - Supported students implementing trees, heaps, hash tables, and graphs in C++; graded assignments and reviewed final term projects.
- **Discrete Structures** (Fall 2025) — *Instructor: Dr. Nouman Durrani*
  - Assisted with logic, set theory, combinatorics, proof methods, and recurrence relations; graded problem sets with detailed feedback.
- **Digital Logic Design** (Spring 2025) — *Instructor: Ms. Rabia Tabassum*
  - Evaluated lab quizzes and circuit assignments; ran tutorials on Boolean algebra, Karnaugh maps, and combinational and sequential circuits.
- **Computing Ethics & Professional Practices** (Spring 2025) — *Instructor: Ms. Wajeeha Raheeq*
  - Facilitated discussions on ethics, intellectual property, and data privacy; evaluated written case studies.`,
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
