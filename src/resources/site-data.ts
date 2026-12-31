// Everything the site says about its owner: Sindhu C.
// Only verified facts from MY-FACTS.md and Sindhu.pdf are included here.
// **words** between two asterisks get a marker swipe behind them.

type SocialLink = { name: string; link: string };

type Experience = {
  company: string;
  timeframe: string;
  role: string;
  link?: string;
  achievements: string[];
};

type Product = {
  name: string;
  url: string;
  logo: string;
  logoTile?: string;
  slug: string;
  description: string;
  stats: { value: string; label: string }[];
};

type Studio = {
  name: string;
  url: string;
  tag: string;
  description: string;
  logo: string;
  slug: string;
  stats: { value: string; label: string }[];
};

const siteData = {
  // Placeholder local URL until this portfolio is deployed online.
     baseURL: "https://sindhuprofile.vercel.app",
  keywords: [
    "Sindhu C",
    "Python Full Stack Developer",
    "AI & ML Enthusiast",
    "BCA Graduate",
    "Indian Sign Language Detection",
    "Python",
    "Java",
    "Django",
    "Flask",
    "SQL",
    "MySQL",
    "TensorFlow",
    "OpenCV",
  ],
  person: {
    firstName: "Sindhu",
    lastName: "C",
    name: "Sindhu C",
    roles: ["Python Full Stack Developer", "AI & ML Enthusiast"],
    role: "Python Full Stack Developer | AI & ML Enthusiast",
    // Photo left blank per owner choice; email added as contact link.
    avatar: "",
    email: "sindhuc2003@gmail.com",
    languages: ["English", "Kannada", "Tamil", "Hindi"],
    biography:
      "Hi, I'm Sindhu C, a BCA graduate from Bangalore with a love for building things with Python.\n\nI studied BCA at University College of Science (2022-2025) and trained in Python Full Stack with AI at TAI Academy. I enjoy understanding how software works, from what people see on the screen to the logic running behind it, and I'm especially curious about AI and machine learning.\n\nI can communicate in English, Kannada, Tamil and Hindi. I'm now looking for an entry-level IT role where I can learn from a good team, take on real problems and keep growing as a developer.",
  },
  home: {
    about:
      "Hi, I'm Sindhu C, a BCA graduate from Bangalore with a love for building things with Python.\n\nI studied BCA at University College of Science (2022-2025) and trained in Python Full Stack with AI at TAI Academy. I enjoy understanding how software works, from what people see on the screen to the logic running behind it, and I'm especially curious about AI and machine learning.\n\nI can communicate in English, Kannada, Tamil and Hindi. I'm now looking for an entry-level IT role where I can learn from a good team, take on real problems and keep growing as a developer.",
    stats: [
      { value: "8.97", label: "BCA CGPA" },
      { value: "94.5%", label: "Pre-University" },
      { value: "87.36%", label: "SSLC" },
    ],
    stack: [
      "Python",
      "Java",
      "HTML",
      "CSS",
      "Django",
      "Flask",
      "SQL",
      "MySQL",
      "Machine Learning",
      "TensorFlow",
      "OpenCV",
      "OOP",
      "Data Structures",
    ],
  },
  // No software studio applies, so this section is hidden on the home page.
  studio: null as Studio | null,
  // Projects shown on the home page. `slug` matches the file in src/app/work/projects.
  products: [
    {
      name: "Real-Time Sign Language Detection and Translation",
      url: "https://github.com/Sin542/Sign-Language-Detection",
      logo: "",
      slug: "sign-language-detection",
      description:
        "Indian Sign Language translator using Python, TensorFlow, OpenCV, and Flask, with a 3D animated avatar, live webcam feed, text-to-speech, and an activity dashboard.",
      stats: [],
    },
  ] as Product[],
  social: [
    { name: "github", link: "https://github.com/Sin542" },
    { name: "linkedin", link: "https://linkedin.com/in/sindhu-c-software" },
    { name: "email", link: "mailto:sindhuc2003@gmail.com" },
  ] as SocialLink[],
  about: {
    intro:
      "Hi, I'm Sindhu C, a BCA graduate from Bangalore with a love for building things with Python.\n\nI studied BCA at University College of Science (2022-2025) and trained in Python Full Stack with AI at TAI Academy. I enjoy understanding how software works, from what people see on the screen to the logic running behind it, and I'm especially curious about AI and machine learning.\n\nI can communicate in English, Kannada, Tamil and Hindi. I'm now looking for an entry-level IT role where I can learn from a good team, take on real problems and keep growing as a developer.",
    experiences: [
      {
        company: "KJK 2.0, Tumkur University",
        timeframe: "March 2025 — July 2025",
        role: "Graphic Design Intern",
        achievements: [
          "Designed promotional content including posters, logos, flyers, brochures, and social media advertisements, following appropriate size, format, and presentation standards.",
        ],
      },
    ] as Experience[],
    studies: [
      {
        name: "Bachelor of Computer Applications (BCA)",
        description: "University College of Science · 2022–2025 · CGPA: 8.97",
      },
      {
        name: "Pre-University",
        description: "Sri Saphagiri PU College · 2022 · 94.5%",
      },
      {
        name: "SSLC",
        description: "Sofiya English School · 2020 · 87.36%",
      },
    ],
    technical: [
      {
        title: "Programming",
        description: "Core programming languages used in projects and coursework.",
        tags: ["Python", "Java"],
      },
      {
        title: "Web Development",
        description: "Frontend layout and responsive interfaces.",
        tags: ["HTML", "CSS", "Frontend Development", "Responsive UI Design"],
      },
      {
        title: "Frameworks & APIs",
        description: "Web application backends and API integration.",
        tags: ["Django", "Flask", "REST APIs"],
      },
      {
        title: "Database Management",
        description: "Relational databases and queries.",
        tags: ["SQL", "MySQL"],
      },
      {
        title: "AI & Machine Learning",
        description: "Computer vision and machine learning libraries.",
        tags: ["Artificial Intelligence", "Machine Learning", "TensorFlow", "OpenCV"],
      },
      {
        title: "Core CS & Development",
        description: "Foundational software engineering concepts.",
        tags: [
          "OOP",
          "Data Structures",
          "Exception Handling",
          "File Handling",
          "Backend Development",
          "Database Integration",
          "Full-Stack Development",
        ],
      },
    ],
    certifications: [
      {
        name: "Python Full Stack with AI",
        issuer: "TAI Academy",
        details:
          "Training in Core Python, Advanced Python, Django, MySQL, frontend development, OOP, Data Structures, exception handling, file handling, REST APIs, and AI tools. Covered hands-on full-stack development, from database integration to responsive UI design.",
      },
      {
        name: "Machine Learning with Python",
        issuer: "IBM SkillsBuild · October 2025",
        details: "",
      },
      {
        name: "Learning of Artificial Intelligence",
        issuer: "IBM SkillsBuild · November 2025",
        details: "",
      },
    ],
    highlights: [
      {
        title: "Workshops",
        text: "Cyber Security; Technology Behind Speech Recognition (Tumkur University); Artificial Intelligence (Tumkur University).",
      },
      {
        title: "Participation",
        text: "SEPME Business Simulation at Sri Saphagiri PU College; presented a virtual business project.",
      },
      {
        title: "Achievements",
        text: "Academic Excellence in PUC; ranked first in school in SSLC; participated in various competitions.",
      },
      {
        title: "Soft Skills",
        text: "Communication, Leadership, Time Management, Problem-Solving, Teamwork.",
      },
    ],
  },
  github: {
    username: "Sin542",
    // Fallback repo if GitHub profile pins cannot be read.
    highlight: ["Sign-Language-Detection"],
    // Repositories hidden from the portfolio site (case-insensitive).
    exclude: ["IronLadyProject"],
    description: "Public repositories on GitHub from Sindhu C.",
  },
};

export type SiteData = typeof siteData;
export type { Product };
export default siteData;
