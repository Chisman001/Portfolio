import type { Certification } from "@/types/project"
import { site } from "@/content/site"

const folder = site.certificationsFolderUrl

export const certifications: Certification[] = [
  {
    name: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    credentialUrl: folder,
  },
  {
    name: "Claude with the Anthropic API",
    issuer: "Anthropic",
    credentialUrl: folder,
  },
  {
    name: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    credentialUrl: folder,
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    credentialUrl: folder,
  },
]

export const allCertifications: Certification[] = [
  ...certifications,
  { name: "AI Fluency: AI Capabilities & Limitations", issuer: "Anthropic", credentialUrl: folder },
  { name: "AI Fluency for Builders", issuer: "CodePath and Anthropic", credentialUrl: folder },
  { name: "Claude Code 101", issuer: "Anthropic", credentialUrl: folder },
  { name: "Claude 101", issuer: "Anthropic", credentialUrl: folder },
  { name: "Claude Platform 101", issuer: "Anthropic", credentialUrl: folder },
  { name: "Introduction to Claude Cowork", issuer: "Anthropic", credentialUrl: folder },
  { name: "Introduction to subagents", issuer: "Anthropic", credentialUrl: folder },
  { name: "Teaching the AI Fluency Framework", issuer: "Anthropic", credentialUrl: folder },
  { name: "AI Fluency for educators", issuer: "Anthropic", credentialUrl: folder },
  { name: "AI Fluency for nonprofits", issuer: "Anthropic and GivingTuesday", credentialUrl: folder },
  { name: "Claude with Google Vertex AI", issuer: "Anthropic", credentialUrl: folder },
  { name: "Claude with Amazon Bedrock", issuer: "Anthropic", credentialUrl: folder },
]
