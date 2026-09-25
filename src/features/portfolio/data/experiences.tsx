import {
  BinaryIcon,
  BriefcaseBusinessIcon,
  CodeXmlIcon,
  CpuIcon,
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
    locationType: "On-site",
    positions: [
      {
        id: "sta-fall-2026",
        title: "Student Teaching Assistant — DAA & Software Engineering",
        employmentPeriod: {
          start: "08.2026",
        },
        employmentType: "Part-time",
        icon: <CodeXmlIcon />,
        description: `- **Design & Analysis of Algorithms (DAA)** — *Instructor: Sir Kamran Ali*
  - Mentor students in asymptotic complexity analysis, divide-and-conquer, greedy techniques, dynamic programming, and advanced graph algorithms.
  - Conduct tutorial sessions to break down complex algorithmic problems, clarify proofs of correctness, and evaluate problem-solving assignments and coding assessments.
- **Software Engineering (SE)** — *Instructor: Ms. Muntaha*
  - Guide student development teams through Agile/Scrum sprint cycles, requirements engineering, architectural design patterns, and UML system modeling.
  - Review software requirements specifications (SRS), project proposals, and sprint deliverables while enforcing clean code standards and version control best practices.`,
        skills: [
          "Algorithms",
          "Dynamic Programming",
          "Graph Theory",
          "Software Engineering",
          "Agile Methodologies",
          "System Design",
          "UML",
        ],
        isExpanded: true,
      },
      {
        id: "sta-fall-2025",
        title:
          "Student Teaching Assistant — Data Structures & Discrete Structures",
        employmentPeriod: {
          start: "07.2025",
          end: "12.2025",
        },
        employmentType: "Part-time",
        icon: <BinaryIcon />,
        description: `- **Data Structures (BCS-3F)** — *Instructor: Sir Basit Ali*
  - Supported students in implementing and optimizing linear and non-linear data structures (trees, heaps, hash tables, graphs) in C++.
  - Evaluated and graded coding assignments, reviewed project proposals, and conducted technical evaluations and code reviews for final term projects.
- **Discrete Structures (BCS-3F)** — *Instructor: Dr. Nouman Durrani*
  - Assisted students with propositional and predicate logic, set theory, combinatorics, proof methods, and recurrence relations.
  - Graded problem sets and assessed analytical project submissions, providing detailed feedback to reinforce theoretical concepts.`,
        skills: [
          "Data Structures",
          "C++",
          "Discrete Mathematics",
          "Combinatorics",
          "Graph Theory",
          "Logic & Proofs",
        ],
      },
      {
        id: "sta-spring-2025",
        title: "Student Teaching Assistant — Digital Logic Design & Ethics",
        employmentPeriod: {
          start: "01.2025",
          end: "08.2025",
        },
        employmentType: "Part-time",
        icon: <CpuIcon />,
        description: `- **Digital Logic Design (DLD)** — *Instructor: Ms. Rabia Tabassum*
  - Assisted course instructor by evaluating lab quizzes and circuit design assignments, and providing targeted academic support.
  - Facilitated one-on-one and group tutorial sessions covering Boolean algebra, Karnaugh maps, combinational logic, and sequential synchronous circuits.
- **Computing Ethics & Professional Practices** — *Instructor: Ms. Wajeeha Raheeq*
  - Facilitated assessment reviews and discussions examining ethical dilemmas, intellectual property, data privacy, and responsible engineering practices.
  - Evaluated written case studies and assignments to foster critical thinking and adherence to professional computing codes of conduct.`,
        skills: [
          "Digital Logic Design",
          "Boolean Algebra",
          "Circuit Analysis",
          "Computing Ethics",
          "Professional Practices",
        ],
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
    locationType: "Remote",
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
