/**
 * Every project on the site. To add one, copy an entry, give it a unique slug
 * and pick its categories. Pages, galleries and SEO update automatically.
 * Only write results you can show evidence for.
 */
import type { CategoryId } from "./categories";

export type Status = "Completed" | "In progress" | "Concept";

export interface Project {
  slug: string;
  title: string;
  status: Status;
  categories: CategoryId[];
  summary: string;
  problem?: string;
  solution?: string;
  contribution?: string;
  features?: string[];
  flow?: string[];
  results?: string[];
  tech: string[];
  repos?: { label: string; url: string }[];
  demo?: string;
  shot?: string;
}

const gh = "https://github.com/i220546-Fizza";

export const projects: Project[] = [
  {
    slug: "prepifyai", title: "PrepifyAI", status: "Completed", categories: ["ai-ml", "nlp", "full-stack"],
    summary: "AI-powered exam preparation for FBISE Matric/FSc and MDCAT/ECAT students: a mobile app and an API. Final year team project.",
    problem: "Students preparing for board and entry exams need practice questions tied to their textbooks and a way to see what to revise.",
    solution: "Textbook content is chunked, embedded and searched. Retrieved passages go to a language model that writes multiple-choice and long-answer questions, and a fine-tuned DistilBERT model links past-paper questions to topics.",
    contribution: "Contributed to the app and API: developed FastAPI services with authentication and PostgreSQL/pgvector schemas, built the React Native client, implemented RAG question generation and fine-tuned DistilBERT.",
    features: ["Question generation as cached background jobs", "Past-paper upload with OCR", "Performance analytics and revision planner", "Feedback chatbot and streaks", "pytest suite and GitHub Actions CI"],
    flow: ["Textbook text", "Chunks and embeddings", "FAISS / pgvector search", "Groq language model", "Questions in the app"],
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "FAISS", "Sentence Transformers", "DistilBERT", "Groq API", "React Native", "TypeScript", "Docker"],
    repos: [{ label: "Project repository", url: "https://github.com/fizzasarfraz515/PrepifyAI--Final-Year-Project-" }, { label: "Mobile app", url: `${gh}/PREPIFYAI` }],
  },
  {
    slug: "lumos", title: "LUMOS: dataset shift in medical imaging", status: "Completed", categories: ["ai-ml", "computer-vision", "research"],
    summary: "Five controlled dataset shifts on lumbar X-rays, five standard detectors, and a custom detector that also names the kind of shift. MS course project, team of three.",
    problem: "A model trained at one hospital can lose accuracy at another without any warning. In the study, a classifier that relied on a corner marker fell from 0.94 to 0.06 accuracy when the marker was reversed.",
    solution: "A detector runs one test for each part of the data distribution on ResNet-18 features, then two random forests predict shift type and severity.",
    contribution: "One of three team members (CS-871 Machine Learning).",
    features: ["Patient-level data splits", "Acquisition, view, label, concept and spurious shifts", "Comparison with MMD, KS-PCA, C2ST, BBSD and BBSE", "Held-out set used once, without tuning", "Streamlit demonstration app"],
    flow: ["X-ray batches", "ResNet-18 features", "Statistical tests", "Random forests", "Shift, type and severity"],
    results: ["Held-out detection AUROC: 0.92 with labels, 0.77 without (120 patients)", "Limitation: false-alarm rate was 0.30 with labels and 0.18 without, above the 0.05 target", "Limitation: the base classifier is weak (0.41 test accuracy)"],
    tech: ["Python", "PyTorch", "ResNet-18", "Scikit-learn", "Streamlit"],
  },
  {
    slug: "explainable-ai-unsw-nb15", title: "Explainable intrusion detection on UNSW-NB15", status: "Completed", categories: ["ai-ml", "research"],
    summary: "An ensemble deep learning model that detects network intrusions, with SHAP showing which features drive each prediction.",
    problem: "Security analysts need to know why traffic was flagged, not only that it was.",
    solution: "Train an ensemble on UNSW-NB15 and explain its predictions with SHAP values.",
    flow: ["Network records", "Preprocessing", "Deep learning ensemble", "Intrusion prediction", "SHAP explanation"],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "SHAP", "UNSW-NB15"],
  },
  {
    slug: "yolov8-face-pipeline", title: "YOLOv8 face detection and recognition", status: "Completed", categories: ["computer-vision", "ai-ml"],
    summary: "A three-stage identity verification pipeline for unconstrained conditions.",
    problem: "Faces captured outside controlled settings vary in pose, lighting and background.",
    solution: "Detect the face, segment it, then compare embeddings.",
    flow: ["Image", "YOLOv8-Face detection", "VRP-SAM segmentation", "MobileFaceNet embedding (ArcFace loss)", "Identity verification"],
    tech: ["Python", "YOLOv8-Face", "VRP-SAM", "MobileFaceNet", "ArcFace", "OpenCV"],
  },
  {
    slug: "customer-churn-prediction", title: "Customer churn prediction", status: "Completed", categories: ["data-science", "ai-ml"],
    summary: "An academic machine learning project to predict which customers are likely to leave.",
    tech: ["Machine learning"],
  },
  {
    slug: "flowdocs", title: "FlowDocs: invoice and document automation", status: "In progress", categories: ["full-stack"],
    summary: "A planned web and mobile product for business invoices and approvals. The architecture and roadmap are designed; the application is not yet released.",
    problem: "Companies need invoices approved, sent and tracked without losing steps between tools.",
    solution: "One FastAPI back end and PostgreSQL database for a web app and an Expo mobile app, with an event outbox so automations are not lost.",
    contribution: "Product architecture and roadmap.",
    features: ["Planned: approval workflows", "Planned: PDF generation per approved version", "Planned: OCR for incoming documents"],
    flow: ["Web / mobile app", "FastAPI", "PostgreSQL event outbox", "Scheduler", "Background workers"],
    tech: ["FastAPI", "PostgreSQL", "React", "Expo"],
  },
  {
    slug: "story2audio", title: "Story2Audio", status: "Completed", categories: ["nlp"],
    summary: "A Flask application that turns written stories into audio, offline, using pyttsx3.",
    problem: "Listening to a story should not depend on a paid or online speech service.",
    solution: "A web form accepts text and pyttsx3 generates the speech locally.",
    flow: ["Story text", "Flask app", "pyttsx3", "Audio"],
    tech: ["Python", "Flask", "pyttsx3"],
  },
  {
    slug: "nb-classic-scents", title: "NB Classic Scents", status: "Completed", categories: ["full-stack"],
    summary: "A full-stack perfume store with a scent finder, cart, checkout and admin panel.",
    features: ["Accounts, wishlist, cart and checkout", "Orders and reviews", "Scent-finder quiz", "Admin panel"],
    flow: ["React storefront", "Express API", "MongoDB"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    repos: [{ label: "Repository", url: `${gh}/NB-fragrance-` }],
  },
  {
    slug: "fizara-n-sitara", title: "Fizara-N-Sitara jewellery store", status: "Completed", categories: ["full-stack"],
    summary: "A full-stack jewellery store with product pages, cart, checkout and an admin panel.",
    features: ["Accounts, wishlist, cart and checkout", "Orders and reviews", "Admin panel"],
    flow: ["React storefront", "Express API", "MongoDB"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    repos: [{ label: "Repository", url: `${gh}/Elegant-Jewllery` }],
    demo: "https://fizarasitara.com", shot: "/shots/jewellery.webp",
  },
  {
    slug: "student-performance", title: "Student performance prediction", status: "Completed", categories: ["data-science", "ai-ml"],
    summary: "Linear and logistic regression with Ridge and Lasso, written by hand and checked against scikit-learn.",
    problem: "Can background factors predict a student's score, or flag students at risk?",
    solution: "Leakage-safe pipelines with nested cross-validation, compared against simple baselines on a public dataset and a class survey.",
    features: ["Own OLS and gradient-descent logistic regression", "Ridge and Lasso study", "Baseline comparison for every result"],
    results: ["Background variables explain about 16 to 22% of score variance on the public dataset", "At-risk accuracy 0.77 against a 0.72 baseline, but recall only 0.38", "The small class survey held almost no learnable signal"],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
  },
  {
    slug: "retail-demand-forecasting", title: "Retail sales and demand forecasting", status: "Completed", categories: ["data-science"],
    summary: "Exploratory analysis, feature engineering and a comparison of regression models on historical sales data.",
    flow: ["Sales history", "Exploration", "Features", "Regression models", "Demand forecast"],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
  },
  {
    slug: "flight-delay-prediction", title: "Flight delay prediction", status: "Completed", categories: ["data-science", "ai-ml"],
    summary: "Regression models that use historical weather data to predict flight delays.",
    tech: ["Python", "Scikit-learn"],
  },
  {
    slug: "cnn-reproduction", title: "CNN research paper reproduction", status: "Completed", categories: ["ai-ml", "computer-vision", "research"],
    summary: "A PyTorch reproduction using Mish activation and Squeeze-and-Excitation blocks, trained on CIFAR-10.",
    tech: ["PyTorch", "CIFAR-10", "Mish", "Squeeze-and-Excitation"],
  },
  {
    slug: "next-vision-studio", title: "Next Vision Studio", status: "Completed", categories: ["computer-vision", "full-stack"],
    summary: "Object detection on images and video, showing bounding boxes, confidence scores and statistics.",
    flow: ["Upload", "FastAPI", "YOLO model", "Results in React"],
    tech: ["Python", "FastAPI", "OpenCV", "YOLO", "React", "TypeScript", "Vite"],
  },
  {
    slug: "supportmate-ai", title: "SupportMate AI", status: "Completed", categories: ["nlp", "full-stack"],
    summary: "A customer support chat assistant for a fictional online store.",
    problem: "A support bot must not invent policies.",
    solution: "Answers are grounded in a built-in FAQ, and out-of-scope questions go to human support.",
    features: ["Request validation and capped history", "API key kept on the server", "Restricted CORS and health endpoint"],
    flow: ["React chat", "FastAPI", "FAQ context", "Groq model", "Answer or hand-off"],
    tech: ["React", "TypeScript", "Vite", "FastAPI", "Pydantic", "Groq API"],
    repos: [{ label: "Repository", url: "https://github.com/fizzasarfraz515/SupportMate-AI-Portfolio-Project" }],
  },
  {
    slug: "agentic-ocr", title: "Privacy-aware OCR analyser", status: "Completed", categories: ["computer-vision", "nlp"],
    summary: "Extracts text from images, redacts sensitive details such as ID numbers and emails, and summarises the result with a language model.",
    features: ["Image preprocessing and OCR", "Redaction of sensitive patterns", "Consent step and audit log", "Word export"],
    flow: ["Image", "Tesseract OCR", "Redaction", "Language model", "Report"],
    tech: ["Python", "Streamlit", "Tesseract", "Pillow", "Groq API"],
    repos: [{ label: "Repository", url: `${gh}/Agentic-OCR-System` }],
  },
  {
    slug: "image-to-word", title: "Image to Word OCR", status: "Completed", categories: ["computer-vision"],
    summary: "A Streamlit app that reads text from an image and exports it as a Word document.",
    tech: ["Python", "Streamlit", "Tesseract", "python-docx"],
    repos: [{ label: "Repository", url: `${gh}/Image-to-Word-OCR` }],
  },
  {
    slug: "hidayah", title: "Hidayah: Islamic learning platform", status: "In progress", categories: ["nlp", "full-stack"],
    summary: "A source-grounded learning platform. The design system and landing page are built; the back end and retrieval assistant are not started.",
    problem: "Learners need to see the source behind every answer.",
    solution: "Plan: a website and mobile app on one back end, with every claim traceable to an approved source.",
    flow: ["Approved sources", "Retrieval (planned)", "Answer with citations (planned)"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repos: [{ label: "Repository", url: `${gh}/Hidayah` }], shot: "/shots/hidayah.webp",
  },
  {
    slug: "everfine-printers", title: "Everfine Printers website", status: "Completed", categories: ["full-stack"],
    summary: "A business website for a printing company.",
    tech: ["Web"], demo: "https://everfine-printers.web.app",
  },
  {
    slug: "classroom-management", title: "Classroom Management System", status: "Completed", categories: ["full-stack"],
    summary: "A team-built platform for managing classroom activity.",
    tech: ["Python", "Flask"],
  },
  {
    slug: "homecog", title: "HomeCog: game-based cognitive screening", status: "Concept", categories: ["research", "ai-ml"],
    summary: "A research proposal for screening mild cognitive impairment in older adults in Pakistan with little formal education.",
    problem: "Mild cognitive impairment is often missed; paper tests need trained examiners and tools that require reading exclude many people.",
    solution: "Voice-guided Urdu game tasks, validated against a blinded clinical diagnosis with a sealed test set.",
    contribution: "Team research proposal, building on a critical review of 16 digital cognitive tests (2021 to 2026).",
    features: ["Literature review of 16 studies", "Prospective diagnostic-accuracy design", "Elastic-net model compared with a random forest", "Stated targets, not results: AUC and sensitivity of at least 0.80"],
    flow: ["Game tasks", "Accuracy and timing", "Scoring model", "Risk level", "Clinician review"],
    tech: ["Study design", "Literature review", "Logistic regression (planned)"],
  },
];

/** Homepage order. */
export const featuredSlugs = ["prepifyai", "lumos", "explainable-ai-unsw-nb15", "yolov8-face-pipeline", "customer-churn-prediction", "flowdocs", "story2audio", "nb-classic-scents"];
export const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s)!);

/** Named projects whose code or notes are not published yet. Move one into `projects` once documented. */
export const undocumented = ["Titanic survival prediction", "BCI classification", "DBSCAN, OPTICS and Mean Shift clustering", "Automated Excel and CSV reporting", "PDF invoice and data extraction", "Website data collection and Google Sheets automation", "RAG document assistant", "MindTrace AI", "DreamMind AI"];
