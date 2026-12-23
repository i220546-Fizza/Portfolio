export const categories = [
  { id: "ai-ml", title: "AI and Machine Learning", blurb: "Models, evaluation, explainability and predictive work." },
  { id: "computer-vision", title: "Computer Vision", blurb: "Detection, segmentation, recognition and OCR." },
  { id: "data-science", title: "Data Science and Analytics", blurb: "Analysis, forecasting and data automation." },
  { id: "nlp", title: "NLP and AI Applications", blurb: "Retrieval, language models and speech." },
  { id: "full-stack", title: "Full-Stack Development", blurb: "Web and mobile products with their back ends." },
] as const;

export type CategoryId = (typeof categories)[number]["id"] | "research";
