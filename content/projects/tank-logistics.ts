import type { Project } from "@/types/project"

export const tankLogistics: Project = {
  slug: "tank-logistics",
  title: "Tank / Logistics Optimization",
  subtitle: "Discrete-event simulation and decision support",
  oneLiner:
    "A discrete-event logistics simulator for CNG virtual pipeline operations — tank filling, truck routing, and configuration search with a replayable visual run.",
  featured: false,
  tags: ["Simulation", "Optimization", "Python", "Decision Support"],
  outcome:
    "Compared fleet configurations and surfaced a recommended setup of 2 truck heads and 4 tanks, with 96 completed deliveries and an optimization score of 2.84.",
  metricLabel: "Best config",
  metricValue: "96 deliveries · score 2.84",
  heroImage: "/images/projects/tank-logistics/cover.png",
  githubUrl: "https://github.com/Chisman001/logistics-simulation",
  sections: [
    {
      id: "problem",
      title: "Problem and objective",
      paragraphs: [
        "This project treats tank logistics as a decision problem: limited trucks, limited tanks, filling and transport constraints, and a need to allocate resources without relying on intuition alone.",
        "The objective was to simulate operations over a time horizon, make trade-offs visible, and recommend a configuration that can be inspected in a replay UI.",
      ],
    },
    {
      id: "data",
      title: "Dataset and constraints",
      paragraphs: [
        "The simulator is configured with truck count, tank count, and simulation days. Runs emit event traces — for example tank fill started — that can be replayed event by event.",
        "Understanding those constraints was more important than jumping to a solver. The visual canvas shows trucks, tanks, and the road between points so the recommendation is not a black-box score.",
      ],
      images: [
        {
          src: "/images/projects/tank-logistics/cover.png",
          alt: "Logistics simulator setup with trucks, tanks, and a completed 30-day run",
        },
      ],
    },
    {
      id: "approach",
      title: "Approach",
      paragraphs: [
        "I combined discrete-event simulation with configuration search, then compared recommendations against other truck and tank setups using utilization, deliveries, and an optimization score.",
        "The replay view lets a user step through 830 events at variable speed so the plan can be inspected, not only summarized.",
      ],
      images: [
        {
          src: "/images/projects/tank-logistics/replay.png",
          alt: "Logistics simulation replay controls stepping through tank-fill events",
        },
      ],
    },
    {
      id: "results",
      title: "Key results",
      paragraphs: [
        "The recommended configuration used 2 truck heads and 4 tanks: 96 completed deliveries, 99 supply operations, truck utilization 51%, tank utilization 27%, and an optimization score of 2.84.",
        "The useful output is that recommendation plus the evidence behind it — health, downtime, and a visual run — not a single opaque score.",
      ],
      images: [
        {
          src: "/images/projects/tank-logistics/best-config.png",
          alt: "Best configuration panel showing truck heads, tanks, deliveries, and utilization metrics",
        },
      ],
    },
    {
      id: "learnings",
      title: "What I learned",
      bullets: [
        "Simulation work fails quietly if constraints are wrong, even when the engine is correct.",
        "A baseline configuration is required before claiming that an optimized plan is better.",
        "A replayable visual is part of the evidence: stakeholders need to see the operations, not only a table.",
      ],
    },
  ],
}
