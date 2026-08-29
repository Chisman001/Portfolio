export interface CaseStudyImage {
  src: string
  alt: string
}

export interface CaseStudySection {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  images?: CaseStudyImage[]
}

export interface Project {
  slug: string
  title: string
  subtitle?: string
  oneLiner: string
  featured: boolean
  tags: string[]
  outcome: string
  metricLabel?: string
  metricValue?: string
  heroImage?: string
  githubUrl?: string
  demoUrl?: string
  notebookUrl?: string
  sections: CaseStudySection[]
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface ExperienceRole {
  company: string
  title: string
  period: string
  summary: string
  bullets: string[]
  caseStudySlug?: string
}

export interface Certification {
  name: string
  issuer: string
  date?: string
  credentialUrl?: string
}

export interface NavItem {
  label: string
  href: string
}
