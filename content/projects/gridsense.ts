import type { Project } from "@/types/project"

export const gridSense: Project = {
  slug: "gridsense",
  title: "GridSense",
  subtitle: "Energy intelligence platform",
  oneLiner:
    "An energy analytics product that scores business energy use, forecasts next-month cost with LightGBM, and surfaces the result in a live dashboard.",
  featured: false,
  tags: ["Applied ML", "LightGBM", "Next.js", "Forecasting"],
  outcome:
    "Shipped an end-to-end workflow from energy records and scoring through a LightGBM cost forecast and a deployed application.",
  metricLabel: "Forecast",
  metricValue: "LightGBM next-month energy cost",
  heroImage: "/images/projects/gridsense/cover.png",
  githubUrl: "https://github.com/Chisman001/GridSense",
  demoUrl: "https://grid-sense-ai-nine.vercel.app",
  sections: [
    {
      id: "problem",
      title: "Problem",
      paragraphs: [
        "GridSense was built around a practical question for Nigerian businesses: given energy records, can a model forecast next-month cost and produce a score a manager can actually use?",
        "The work covered the full path from records and features through modeling, evaluation, and an application that exposes forecast, score, and trend in one place.",
      ],
    },
    {
      id: "data",
      title: "Data and features",
      paragraphs: [
        "Features were derived from energy cost and consumption records after inspecting distributions, missing values, and which inputs would exist at forecast time.",
        "Business profile fields such as industry, state, and energy source were treated as context for the forecast, not as leakage from future outcomes.",
      ],
    },
    {
      id: "modeling",
      title: "Modeling approach",
      paragraphs: [
        "Next-month energy cost is produced by a LightGBM forecast. The product also computes a GridSense Energy Score so the numeric prediction sits next to a readable performance signal.",
        "The selected model was the one that could be wired into the interface without hiding its failure cases.",
      ],
    },
    {
      id: "results",
      title: "Results and evaluation",
      paragraphs: [
        "The live product shows predicted cost, expected change versus the current period, cost per employee, and the energy score on the same screen as the forecast inputs.",
        "Analytics views track total energy cost, cost per kWh, and monthly consumption versus spend so the forecast is not stranded as a single number.",
      ],
      images: [
        {
          src: "/images/projects/gridsense/cover.png",
          alt: "GridSense forecast page showing predicted next-month energy cost and energy score",
        },
      ],
    },
    {
      id: "insights",
      title: "Important insights",
      bullets: [
        "Feature availability at inference time mattered as much as training-set performance.",
        "An application screenshot is only evidence if it reflects a real model output, not a mock.",
      ],
    },
    {
      id: "application",
      title: "Application",
      paragraphs: [
        "The dashboard includes energy records, analytics, AI insights, forecasting, and reports so the model is not stranded in a notebook. The live app is deployed on Vercel.",
      ],
      images: [
        {
          src: "/images/projects/gridsense/analytics.png",
          alt: "GridSense analytics dashboard with energy cost KPIs and monthly trend chart",
        },
      ],
    },
    {
      id: "learnings",
      title: "Key lessons",
      bullets: [
        "Applied ML is a product problem as well as a modeling problem.",
        "Interface and evaluation should tell the same story: what the model claims, and how well it holds up.",
      ],
    },
  ],
}
