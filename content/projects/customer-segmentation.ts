import type { Project } from "@/types/project"

export const customerSegmentation: Project = {
  slug: "customer-segmentation",
  title: "Customer Segmentation",
  subtitle: "Clustering and business analysis",
  oneLiner:
    "A Streamlit dashboard that segments customers with K-Means on annual income and spending score, then explains each group in business language.",
  featured: false,
  tags: ["K-Means", "Streamlit", "EDA", "Clustering"],
  outcome:
    "Produced four interpretable customer segments with an interactive dashboard for data preview, correlation analysis, and cluster visualization.",
  metricLabel: "Segments",
  metricValue: "4 K-Means customer groups",
  heroImage: "/images/projects/customer-segmentation/cover.png",
  githubUrl: "https://github.com/Chisman001/customer-segmentation",
  sections: [
    {
      id: "question",
      title: "Business question",
      paragraphs: [
        "Treating every customer as average hides the groups that actually behave differently. The question was: which segments exist in the data, and what should a team do differently for each one?",
      ],
    },
    {
      id: "dataset",
      title: "Dataset overview",
      paragraphs: [
        "The analysis used a customer dataset with CustomerID, gender, age, annual income, and spending score. The dashboard lets a user preview rows before clustering so completeness and outliers are visible.",
      ],
      images: [
        {
          src: "/images/projects/customer-segmentation/dataset.png",
          alt: "Dataset preview table of customer demographics and spending scores",
        },
      ],
    },
    {
      id: "eda",
      title: "Exploratory analysis",
      paragraphs: [
        "EDA covered distributions, missing values, and obvious relationships before any clustering. The point was to know the shape of the data so clusters would not be an artifact of scaling mistakes.",
      ],
    },
    {
      id: "patterns",
      title: "Correlations and patterns",
      paragraphs: [
        "An interactive correlation view lets a user pick two numeric fields and read both the coefficient and a plain-language interpretation. That informed which features were useful for clustering and which were redundant.",
      ],
      images: [
        {
          src: "/images/projects/customer-segmentation/correlation.png",
          alt: "Correlation analysis tool showing a strong positive relationship between two customer variables",
        },
      ],
    },
    {
      id: "clustering",
      title: "Clustering",
      paragraphs: [
        "K-Means segmented customers into four groups based on annual income and spending score after scaling. Cluster count was chosen by inspecting cohesion, separation, and whether the resulting groups were interpretable.",
      ],
      images: [
        {
          src: "/images/projects/customer-segmentation/cover.png",
          alt: "Scatter plot of four K-Means customer segments by income and spending score",
        },
      ],
    },
    {
      id: "interpretation",
      title: "Segment interpretation",
      paragraphs: [
        "Each colour on the scatter plot is a group with similar purchasing behaviour — for example high spend at lower income versus low spend at high income. Those profiles are what a marketing team can actually act on.",
      ],
    },
    {
      id: "recommendations",
      title: "Business recommendations",
      bullets: [
        "Treat high-value and at-risk groups as separate actions, not one campaign.",
        "Use segment profiles to choose offers, messaging, or service intensity.",
        "Revisit segments when the underlying behavior distribution shifts.",
      ],
    },
  ],
}
