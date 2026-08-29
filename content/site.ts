import type { NavItem } from "@/types/project"

export const site = {
  name: "Emmanuel Chisom Osita",
  shortName: "Emmanuel Chisom",
  role: "Machine Learning & AI Developer",
  branding: "Machine Learning • AI • Software Engineering",
  claim:
    "I build practical machine learning systems and data-driven products, from problem definition and data analysis to model evaluation and deployment.",
  intro:
    "I am a Computer Science student and aspiring Machine Learning Engineer. I focus on turning messy, real-world data into models and analyses that a team can actually use — with clear evaluation, honest limitations, and decisions that hold up outside a notebook.",
  about:
    "I work at the intersection of machine learning, data analysis, and software. My interest is not in collecting tools, but in using them to frame a problem, inspect the data, and prove whether a model actually helps.",
  howIWork: [
    "Start with the problem and define what needs to be proven.",
    "Inspect and understand the data before modeling.",
    "Build simple, interpretable baselines first.",
    "Validate results rather than trusting model output blindly.",
    "Use AI as a tool for exploration, iteration, and critique while maintaining human judgment.",
  ],
  education: {
    school: "Landmark University",
    program: "Computer Science",
    details:
      "Coursework and independent study in programming, data structures, statistics, and applied machine learning.",
  },
  contact: {
    heading: "Get in touch",
    invite:
      "I am open to relevant ML internships, collaborations, and conversations around data-driven products.",
    closing:
      "If you have an ML project, internship opportunity, or collaboration in mind, I would like to hear from you.",
    email: "chismanemmans@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/chisom-emmanuel-bb183038a/",
    githubUrl: "https://github.com/Chisman001",
    bookingUrl: "https://calendly.com/chismanemmans/30min",
  },
  resumeUrl: "/resume/chisom-emmanuel-resume.pdf",
  certificationsFolderUrl:
    "https://drive.google.com/drive/folders/1YPVSTcz2IMH8Vp48kRLr_R4EopBNgxTv?usp=sharing",
  profileImage: undefined as string | undefined,
}

export const navItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
]
