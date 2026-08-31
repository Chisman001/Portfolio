import type { Certification } from "@/types/project"

const CERT_URLS = {
  teachingAiFluencyFramework:
    "https://drive.google.com/file/d/1EWIcMuS-S2CPhj3SDQ90guKKidMOeVM2/view?usp=sharing",
  aiFluencyForEducators:
    "https://drive.google.com/file/d/1BSMdXMLAYG2tFdC5RyLtB-6_PG12FJYl/view?usp=sharing",
  aiFluencyForStudents:
    "https://drive.google.com/file/d/1KWqap3bl2KLnk-Xk7D_gBSbtYiMlIIpo/view?usp=sharing",
  aiFluencyFrameworkFoundations:
    "https://drive.google.com/file/d/1ye4pyoQKOTjV2RPl57jUyiEwjqPY9sKO/view?usp=sharing",
  aiFluencyForBuilders:
    "https://drive.google.com/file/d/1R1iW4zddvAol16nrqzy4ddiHGyoi5yNL/view?usp=sharing",
  claudeWithAmazonBedrock:
    "https://drive.google.com/file/d/1xEghV489EFPgBFtQs3eZ07HIibJsGH9e/view?usp=sharing",
  aiFluencyForNonprofits:
    "https://drive.google.com/file/d/1t0mdK4ADiRoLAXS4KdpuweaF8-kkrxo9/view?usp=sharing",
  mcpAdvancedTopics:
    "https://drive.google.com/file/d/1YRLYpFhGjEPR8NdH6XXNkplW-xgzlzj2/view?usp=sharing",
  aiFluencyForSmallBusinesses:
    "https://drive.google.com/file/d/1z21RqlV_ui8l6ZOYtHD2D_0ohxy8AA7b/view?usp=sharing",
  aiFluencyCapabilitiesLimitations:
    "https://drive.google.com/file/d/1TVK0nfEBzZk5ibfX4NKlFW_UXyo5x8Lu/view?usp=sharing",
  introductionToMcp:
    "https://drive.google.com/file/d/160MNnoO8em8jRJyqXqIP8dRmZYfCLIUG/view?usp=sharing",
  claudeCodeInAction:
    "https://drive.google.com/file/d/10ihpqhD25kASEkzqsLB37ksz82pmy-K5/view?usp=sharing",
  claudeWithGoogleVertexAi:
    "https://drive.google.com/file/d/1PCjaHWzrnIUns8UBH7mrLTI9zJhqCYiT/view?usp=sharing",
  introductionToAgentSkills:
    "https://drive.google.com/file/d/1cVk5wDzFkDlz4rgVShdqJkhHCQwlvYv2/view?usp=sharing",
  claudeWithAnthropicApi:
    "https://drive.google.com/file/d/1ewy5S4PmHPnrtORS93Q8qNy4p9xshlb2/view?usp=sharing",
  introductionToClaudeCowork:
    "https://drive.google.com/file/d/1Kv3bswp6Ey0eGIEMPArxizS3OmL4oFqB/view?usp=sharing",
  introductionToSubagents:
    "https://drive.google.com/file/d/1ndap6fexTjzonU9F1yQO4XxHWSDdb4fY/view?usp=sharing",
  claudePlatform101:
    "https://drive.google.com/file/d/1W_Y9Q5NYOb3UO4X3XM7Ddl2mP31Zze3K/view?usp=sharing",
  claudeCode101:
    "https://drive.google.com/file/d/1LeRmrRKPUVq4c_3FiuzsR_EWR7dF4Q_p/view?usp=sharing",
  claude101:
    "https://drive.google.com/file/d/1AUEpYucRGT6JEyCSZ4XawUjlhCzXoVRw/view?usp=sharing",
} as const

export const certifications: Certification[] = [
  {
    name: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.aiFluencyFrameworkFoundations,
  },
  {
    name: "Claude with the Anthropic API",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claudeWithAnthropicApi,
  },
  {
    name: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.introductionToMcp,
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claudeCodeInAction,
  },
  {
    name: "AI Fluency: AI Capabilities & Limitations",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.aiFluencyCapabilitiesLimitations,
  },
  {
    name: "AI Fluency for Builders",
    issuer: "CodePath and Anthropic",
    credentialUrl: CERT_URLS.aiFluencyForBuilders,
  },
  {
    name: "Claude Code 101",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claudeCode101,
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claude101,
  },
  {
    name: "Claude Platform 101",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claudePlatform101,
  },
  {
    name: "Introduction to Claude Cowork",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.introductionToClaudeCowork,
  },
  {
    name: "Introduction to subagents",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.introductionToSubagents,
  },
  {
    name: "Teaching the AI Fluency Framework",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.teachingAiFluencyFramework,
  },
  {
    name: "AI Fluency for educators",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.aiFluencyForEducators,
  },
  {
    name: "AI Fluency for Students",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.aiFluencyForStudents,
  },
  {
    name: "AI Fluency for nonprofits",
    issuer: "Anthropic and GivingTuesday",
    credentialUrl: CERT_URLS.aiFluencyForNonprofits,
  },
  {
    name: "AI Fluency for Small Businesses",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.aiFluencyForSmallBusinesses,
  },
  {
    name: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.mcpAdvancedTopics,
  },
  {
    name: "Introduction to Agent Skills",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.introductionToAgentSkills,
  },
  {
    name: "Claude with Google Vertex AI",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claudeWithGoogleVertexAi,
  },
  {
    name: "Claude with Amazon Bedrock",
    issuer: "Anthropic",
    credentialUrl: CERT_URLS.claudeWithAmazonBedrock,
  },
]
