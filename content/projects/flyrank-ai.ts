import type { Project } from "@/types/project"

export const flyrankAi: Project = {
  slug: "flyrank-ai",
  title: "FlyRank AI — ML Content Refresh Prediction",
  subtitle: "Machine learning internship project",
  oneLiner:
    "Identifying content pages at risk of declining search performance using anonymized search data.",
  featured: true,
  tags: ["Python", "Pandas", "DuckDB", "Scikit-learn", "Logistic Regression"],
  outcome:
    "Client-holdout evaluation on 2,288 test rows: a week-4 rule baseline reached Precision@50 of 0.86 versus 0.66 for logistic regression (base rate 0.37).",
  metricLabel: "Precision@50",
  metricValue: "0.86 baseline vs 0.66 logistic regression",
  heroImage: "/images/projects/flyrank-ai/cover.png",
  githubUrl: "https://github.com/Chisman001/ML-internship-starter",
  sections: [
    {
      id: "problem",
      title: "Problem and objective",
      paragraphs: [
        "The internship centered on a practical search-intelligence question: can we identify content pages that are at risk of declining search performance so a team can refresh them first?",
        "The objective was not to predict Google's ranking algorithm. It was to define a decision-support task, prepare anonymized page-level data, compare a transparent baseline against a learned model, and report results with enough honesty that a next action could follow.",
      ],
    },
    {
      id: "data",
      title: "Dataset and data preparation",
      paragraphs: [
        "Work used an anonymized FlyRank search dataset — page-level features such as impressions, clicks, CTR, average position, days since update, and word count — with a client-holdout split so evaluation would not leak across sites.",
        "The holdout used 23,377 train rows across 23 clients and 2,288 test rows across 6 held-out clients. Train label rate was 0.42; test label rate was 0.37.",
      ],
      bullets: [
        "Inspected schema, missingness, and leakage risks before fitting a model.",
        "Kept training and evaluation on a client-holdout split rather than a random row split.",
        "Treated the output as a ranked refresh queue, not a claim about Google's ranking system.",
      ],
    },
    {
      id: "eda",
      title: "Exploratory and signal analysis",
      paragraphs: [
        "Before fitting models, I looked for signal in CTR, staleness, position, and volume — whether a simple view of the data already explained most of the pattern.",
        "Low CTR and days since update were strong directional indicators. That shaped the week-4 baseline: a readable rule rather than a black-box score.",
      ],
    },
    {
      id: "modeling",
      title: "Modeling approach",
      paragraphs: [
        "I started with a transparent week-4 baseline (a rule-based CTR and staleness score), then trained a logistic regression pipeline on the same features and compared both against the test-set base rate.",
        "The emphasis was a fair comparison — same split, same Precision@50 metric, and a clear record of what each method actually ranked in the top 50.",
      ],
      bullets: [
        "Baseline first, then a learned model on the same protocol.",
        "Held six clients entirely out of training.",
        "Tracked Precision@50 because the product question is which pages to review first, not overall accuracy.",
      ],
    },
    {
      id: "evaluation",
      title: "Model evaluation",
      paragraphs: [
        "On the client-holdout test set, both methods beat the 0.37 base rate. The week-4 baseline reached Precision@50 of 0.86. Logistic regression reached 0.66, with 17 false positives in its top 50.",
        "The learned model did not outperform the hand-written rule on this holdout. That result was treated as decision support, not as proof that a more complex model would have been better.",
      ],
      images: [
        {
          src: "/images/projects/flyrank-ai/model-comparison.png",
          alt: "Notebook comparison of base rate, week-4 baseline, and logistic regression Precision@50",
        },
      ],
    },
    {
      id: "results",
      title: "Key results",
      paragraphs: [
        "The strongest ranking signal on this split was the week-4 rule, not logistic regression. CTR percentage had the largest-magnitude coefficient in the learned model (−0.66), followed by total impressions, average position, clicks, days since update, and word count.",
        "The useful output is a documented comparison: what each method ranked, where the model disagreed with the rule, and which result a team should trust for a refresh queue.",
      ],
      images: [
        {
          src: "/images/projects/flyrank-ai/coefficients.png",
          alt: "Top logistic regression coefficients for CTR, impressions, position, clicks, staleness, and word count",
        },
      ],
    },
    {
      id: "findings",
      title: "Important findings and decisions",
      bullets: [
        "A documented baseline made the learned model interpretable: it did not beat the rule, so the next step is diagnosis, not more complexity by default.",
        "Low CTR and staleness were strong enough that a readable score already produced a useful top-50 queue.",
        "Results were reported with limitations so they could be used as decision support, not overclaimed as ranking prediction.",
      ],
    },
    {
      id: "learnings",
      title: "What I learned",
      bullets: [
        "Industry ML work is mostly problem framing, data trust, and evaluation — not model hunting.",
        "A result is only useful if someone else can understand what it does and does not prove.",
        "Keeping a simple baseline in view prevents overclaiming from a more complex model.",
      ],
    },
  ],
}
