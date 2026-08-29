import type { Project } from "@/types/project"

export const housePricePrediction: Project = {
  slug: "house-price-prediction",
  title: "House Price Prediction",
  subtitle: "Predictive modeling",
  oneLiner:
    "An interactive Streamlit app that predicts house prices on the Ames Housing dataset and compares Linear Regression, Decision Tree, and Random Forest.",
  featured: false,
  tags: ["Random Forest", "Scikit-learn", "Streamlit", "Regression"],
  outcome:
    "Random Forest was the best of three models, with MAE 15,777, RMSE 26,179, and R² 0.9145 on the held-out evaluation.",
  metricLabel: "Best model",
  metricValue: "Random Forest · R² 0.9145",
  heroImage: "/images/projects/house-price-prediction/cover.png",
  githubUrl: "https://github.com/Chisman001/house-price-prediction",
  demoUrl: "https://house-price-prediction-chisman.streamlit.app/",
  sections: [
    {
      id: "problem",
      title: "Problem and objective",
      paragraphs: [
        "The task was to predict house prices from tabular property features and to understand which inputs the model relied on.",
        "Success meant a model that beat simpler alternatives and an evaluation that made the size of typical errors visible.",
      ],
    },
    {
      id: "data",
      title: "Dataset and preprocessing",
      paragraphs: [
        "The app uses the Ames Housing dataset: 2,930 rows, 82 columns, and 15,749 missing values. Preprocessing covered missing values, encoding, and a shared pipeline so training and evaluation used the same steps.",
        "The Dataset view lets a user inspect raw rows and summary counts before looking at model scores.",
      ],
      images: [
        {
          src: "/images/projects/house-price-prediction/cover.png",
          alt: "House price prediction app dataset overview with Ames Housing rows and summary statistics",
        },
      ],
    },
    {
      id: "modeling",
      title: "Modeling approach",
      paragraphs: [
        "I compared Linear Regression, Decision Tree, and Random Forest using the same MAE, RMSE, and R² protocol.",
        "The selected model was the one that improved error without becoming the only story on the page — feature importance and a live prediction form sit beside the scores.",
      ],
    },
    {
      id: "evaluation",
      title: "Evaluation",
      paragraphs: [
        "Linear Regression reached R² 0.895. Decision Tree reached 0.841. Random Forest reached MAE 15,777, RMSE 26,179, and R² 0.9145, and was selected as the best overall model.",
        "Those numbers describe error on this holdout. They are not a guarantee on a different city or time period.",
      ],
      images: [
        {
          src: "/images/projects/house-price-prediction/model-performance.png",
          alt: "Model performance comparison showing Random Forest as the best of three regressors",
        },
      ],
    },
    {
      id: "findings",
      title: "Important findings",
      paragraphs: [
        "The useful result is not only the score. It is which features moved the prediction and whether those relationships match domain intuition — which the app surfaces on a dedicated Feature Importance page.",
      ],
    },
    {
      id: "limitations",
      title: "Limitations",
      bullets: [
        "A tabular housing model does not capture every local market shock.",
        "Holdout performance is not a guarantee on a different city or time period.",
        "Feature importance describes this model on this data, not a universal law of pricing.",
      ],
    },
  ],
}
