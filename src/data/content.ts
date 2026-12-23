/** Edit this file to update the site. An empty string means "not added yet". */
export const profile = {
  name: "Fizza Sarfraz",
  role: "AI/ML Developer | Machine Learning Engineer | Data Scientist",
  location: "Islamabad, Pakistan",
  email: "fizzasarfraz515@gmail.com",
  github: "https://github.com/fizzasarfraz515",
  linkedin: "https://www.linkedin.com/in/fizza-sarfraz-45aa052a2",
  fiverr: "",
  cvUrl: "", // put cv.pdf in /public and set this to "/cv.pdf"
};

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  stack: string[];
  challenge: string;
  outcome: string;
  repo: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "prepifyai", title: "PrepifyAI", category: "Final year project, 2025 to 2026", featured: true,
    summary: "An AI-powered exam preparation platform for FBISE Matric/FSc and MDCAT/ECAT students, with a mobile app and an API, built as a team.",
    details: [
      "Textbook content is chunked, embedded and searched with FAISS and pgvector. The retrieved text goes to a language model that writes multiple-choice and long-answer questions as cached background jobs.",
      "A fine-tuned DistilBERT model matches past-paper questions to textbook topics and suggests what to revise.",
      "The FastAPI backend has JWT login, admin roles, Alembic migrations, a pytest suite and GitHub Actions CI. The platform also offers past-paper upload with OCR, performance analytics, a revision planner and a feedback chatbot.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "FAISS", "Sentence Transformers", "DistilBERT", "React Native", "TypeScript"],
    challenge: "", outcome: "", repo: "https://github.com/fizzasarfraz515/PrepifyAI--Final-Year-Project-",
  },
  {
    slug: "lumos", title: "LUMOS", category: "Machine learning", featured: true,
    summary: "A study of dataset shift in medical imaging: what happens when the data a model sees differs from the data it learned from.",
    details: ["The project analyses dataset shift in medical imaging."],
    stack: ["Machine Learning", "Medical Imaging"], challenge: "", outcome: "", repo: "",
  },
  {
    slug: "explainable-ai-unsw-nb15", title: "Explainable AI on UNSW-NB15", category: "Cybersecurity, academic", featured: true,
    summary: "Network intrusion detection on the UNSW-NB15 dataset, with SHAP used to show which features drive each prediction.",
    details: ["An ensemble deep learning model is trained to detect network intrusions.", "SHAP values explain individual predictions, so an analyst can see why traffic was flagged."],
    stack: ["Python", "Scikit-learn", "SHAP", "Pandas"], challenge: "", outcome: "", repo: "",
  },
  {
    slug: "yolov8-face-pipeline", title: "YOLOv8 Face Detection Pipeline", category: "Computer vision, academic", featured: true,
    summary: "A face detection and recognition pipeline aimed at identity verification in unconstrained conditions.",
    details: ["YOLOv8-Face detects faces and VRP-SAM segments them.", "MobileFaceNet produces embeddings trained with ArcFace loss."],
    stack: ["YOLOv8", "VRP-SAM", "MobileFaceNet", "ArcFace", "OpenCV"], challenge: "", outcome: "", repo: "",
  },
  {
    slug: "flight-delay-prediction", title: "Flight Delay Prediction", category: "Predictive modelling, academic", featured: true,
    summary: "Regression models that use historical weather data to predict flight delays.",
    details: ["The work covers data preprocessing, feature engineering and predictive modelling."],
    stack: ["Python", "Scikit-learn"], challenge: "", outcome: "", repo: "",
  },
  {
    slug: "story2audio", title: "Story2Audio", category: "Personal project", featured: true,
    summary: "An offline text-to-speech application that turns written stories into audio.",
    details: ["A Flask web application accepts a story and uses pyttsx3 to generate speech without an external service."],
    stack: ["Python", "Flask", "pyttsx3"], challenge: "", outcome: "", repo: "",
  },
];

export const moreWork: { title: string; text: string; url?: string; label?: string }[] = [
  { title: "SupportMate-AI", text: "Customer support chat assistant for a fictional online store, built with React, FastAPI and the Groq API.", url: "https://github.com/fizzasarfraz515/SupportMate-AI-Portfolio-Project", label: "GitHub" },
  { title: "Next Vision Studio", text: "Object detection on images and video, with a FastAPI and YOLO backend and a React front end." },
  { title: "Retail sales and demand forecasting", text: "Feature engineering and a comparison of regression models on historical sales data." },
  { title: "CNN paper reproduction", text: "PyTorch reproduction using Mish activation and Squeeze-and-Excitation blocks on CIFAR-10." },
  { title: "Classroom Management System", text: "Team-built classroom management platform in Python and Flask." },
  { title: "Jewellery online store", text: "E-commerce website for a jewellery business.", url: "https://fizarasitara.com", label: "Visit site" },
  { title: "Everfine Printers", text: "Business website for a printing company.", url: "https://everfine-printers.web.app", label: "Visit site" },
];

export const skills: [string, string[]][] = [
  ["Machine learning", ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Scikit-learn", "Explainable AI (SHAP)"]],
  ["Language and vision", ["Natural Language Processing", "Computer Vision", "OpenCV", "YOLO"]],
  ["Data", ["Data Science", "Data Analytics", "Pandas", "NumPy", "Data Visualization", "SQL", "MongoDB"]],
  ["Application development", ["FastAPI", "React", "TypeScript"]],
];

export const experience = [
  { when: "2026", title: "IT and Data Analysis Intern", place: "Pakistan Bureau of Statistics", text: "Assisted the IT department with data analysis, system issues and the accurate processing of statistical records." },
  { when: "2025", title: "Software Development Intern", place: "XGRID", text: "Built features and fixed bugs on a movie application." },
  { when: "2022 to 2026", title: "Academic projects", place: "FAST-NUCES Islamabad", text: "Projects in retrieval systems, computer vision, explainable AI and predictive modelling." },
];

export const freelanceNote = ""; // describe real freelance work here

export const research = [
  { title: "Research papers", text: "" },
  { title: "Paper reproduction", text: "Reproduced a CNN research paper in PyTorch, using Mish activation and Squeeze-and-Excitation blocks on CIFAR-10." },
  { title: "Machine learning coursework", text: "Intrusion detection with explainability, face recognition, dataset shift and forecasting." },
  { title: "Research interests", text: "Explainable AI, dataset shift in medical imaging, computer vision, and retrieval-based language applications." },
];

export const services: [string, string][] = [
  ["Machine learning", "Classification, regression and forecasting on your data, from preprocessing to evaluation."],
  ["AI development", "Python applications and APIs that put models and language tools into use."],
  ["Data analysis", "Cleaning, exploration and clear visual summaries that answer a specific question."],
  ["Computer vision", "Detection, segmentation and recognition with OpenCV and YOLO."],
  ["Natural language processing", "Text classification, semantic search and retrieval-augmented features."],
  ["Model development", "Training, fine-tuning and explaining models with TensorFlow or PyTorch."],
];
