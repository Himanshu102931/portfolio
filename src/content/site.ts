// ============================================================================
// THE ONE FILE TO EDIT FOR MOST CHANGES
// Text, links, experience, skills and "Now" items all live here.
// Project case studies are separate: content/projects/*.mdx
// ============================================================================

export const site = {
  name: "Himanshu Gupta",
  // Your real deploy address. Used for the sitemap, robots.txt, canonical URL and social previews.
  url: "https://himanshu-gupta-portfolio-kohl.vercel.app",
  pageTitle: "Himanshu Gupta | CSE (AI/ML) student who builds practical software",
  description:
    "Himanshu Gupta is a B.Tech CSE (AI/ML) student at MRIIRS who builds web apps and Python tools and helps run student tech communities.",

  hero: {
    line: "I build practical web and Python software, and I run student tech communities.",
    intro:
      "Hi, I'm Himanshu. These are the projects I'm proudest of, what each one taught me, and what I'm learning next.",
  },

  // Public contact address. Consider a forwarding alias on your own domain later.
  email: "mehimanshu31@gmail.com",
  // Put your PDF at public/resume.pdf (no phone number). Set to null to hide the button.
  resumeUrl: "/resume.pdf" as string | null,

  links: {
    github: "https://github.com/Himanshu102931",
    linkedin: "https://www.linkedin.com/in/himanshu-gupta-74305722a/",
    leetcode: "https://leetcode.com/u/reDZLIRYJO/",
    instagram: "https://www.instagram.com/himshugupta31/",
  },

  shortBio:
    "B.Tech Computer Science (AI/ML) student at MRIIRS, graduating in 2027. I build web apps and Python tools, and I work as Community Manager at Hackers Cult, a student tech community that runs hackathons and events.",

  aboutParagraphs: [
    "I am a final-year B.Tech student in Computer Science and Engineering (AI/ML) at MRIIRS, graduating in May 2027. I like turning an idea into something a person can open and use, and then finding out why it works or breaks.",
    "My projects are a mix of web apps and Python. PlacementOS is a local-first learning platform I designed and directed to organise computer science and placement preparation, with a structured curriculum, interactive lessons and a deterministic spaced-revision engine. PomoFocus Clock is a privacy-first Pomodoro and task app. With a project partner I built an interactive Streamlit lab that tests how minimum-spanning-tree clustering and K-Means behave under noise and outliers. I also built a small Asteroids game in Pygame while working through a guided course.",
    "I use AI tools while building, and each project page says where and how. Beyond software, I am Community Manager at Hackers Cult, coordinating teams and operations across student hackathons, and I have worked on media and design for campus theatre and sustainability groups.",
    "Right now I am practising data structures and algorithms and learning backend development and deployment. I am looking for software or data roles where I can keep learning on real systems.",
  ],

  education: [
    {
      what: "B.Tech, Computer Science and Engineering (AI/ML)",
      where: "Manav Rachna International Institute of Research and Studies (MRIIRS)",
      when: "2023 to 2027, expected May 2027",
    },
    { what: "CBSE Class 12", where: "KSK Academy, New Delhi", when: "2023" },
    { what: "CBSE Class 10", where: "KSK Academy, New Delhi", when: "2021" },
  ],

  // Newest first. Add or remove entries freely.
  work: [
    {
      when: "Mar 2025 to present",
      role: "Community Manager",
      org: "Hackers Cult",
      summary:
        "Coordinate teams and day-to-day operations across student hackathons and tech events, including HACKNITE: Code Royale, HACKBLOX and ONE HACK.",
    },
    {
      when: "Jun to Aug 2026",
      role: "AI Intern",
      org: "Codec Technologies",
      summary: "Eight-week AI internship.",
    },
    {
      when: "1 Jul to 15 Aug 2025",
      role: "Frontend Web Development Intern",
      org: "MotionCut",
      summary: "Built five guided frontend projects as part of the internship.",
    },
    {
      when: "15 Apr to 15 Jul 2024",
      role: "Graphic Designer Intern",
      org: "Dresset",
      summary: "Graphic design internship.",
    },
  ],

  leadership: [
    {
      when: "2023 to present",
      role: "Media Head",
      org: "Theatre Society",
      summary: "Lead media work for the college theatre society.",
    },
    {
      when: "2023 to present",
      role: "Co-Coordinator",
      org: "Eco Society",
      summary: "Co-coordinate activities for the college sustainability society.",
    },
  ],

  // Honest wording: these are participation or attendance, not awards.
  certificates: [
    { when: "Sep 2025", title: "AIBI Verse Workshop (Data Dynamos Club)", kind: "Participation" },
    { when: "29 Jun 2025", title: "National Student Paryavaran Competition inauguration", kind: "Attendance" },
    { when: "2025", title: "Innovate X Hackathon", kind: "Participation" },
    { when: "2025", title: "Synapse.AI Hackathon", kind: "Participation" },
  ],

  // Four plain groups, no proficiency bars. Only Group 1 is claimed as independent.
  skills: [
    {
      group: "Use independently",
      note: "I can build with these on my own.",
      items: ["Python", "Git and GitHub"],
    },
    {
      group: "Used with guidance or AI",
      note: "Each appears in a project page that says how much help I had.",
      items: [
        "Pygame and object-oriented design (guided course project)",
        "React, TypeScript, Vite, Tailwind CSS (AI-assisted)",
        "Next.js (AI-assisted)",
        "NumPy, scikit-learn, Streamlit, Plotly, pytest (group project)",
      ],
    },
    {
      group: "Learning now",
      note: "In progress, not yet claimed as strengths.",
      items: ["Data structures and algorithms", "Backend development", "Databases", "Deployment and cloud"],
    },
    {
      group: "Basics",
      note: "Working knowledge, early stage.",
      items: ["HTML and CSS (beginner)", "JavaScript (basic)"],
    },
  ],

  // Projects that get a short card, not a full case study.
  otherProjects: [
    {
      year: "2026",
      title: "Asteroids",
      label: "Guided course project",
      summary:
        "A Pygame arcade game with a player ship, shots and splitting asteroids, built while following a guided course. Clean, readable code; I plan to add features the course did not specify.",
      repo: "https://github.com/Himanshu102931/Asteroids",
    },
  ],

  now: {
    updated: "6 Dec 2026",
    building: [
      "This portfolio site, built by hand with Next.js and MDX.",
      "Authoring curriculum lessons and tests for PlacementOS 2.0.",
    ],
    learning: [
      "Data structures and algorithms, practised on LeetCode.",
      "Backend development, databases and deployment.",
    ],
    looking:
      "Software or data roles for 2027 where I can keep learning on real systems.",
  },
};

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/now", label: "Now" },
  { href: "/contact", label: "Contact" },
];
