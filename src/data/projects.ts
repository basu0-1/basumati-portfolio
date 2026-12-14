import type { ProjectItem } from '../types/portfolio';

export const projectsList: ProjectItem[] = [
  {
    id: 'edushield-ai',
    title: 'EduShield AI',
    subtitle: 'Student Dropout Prediction and Early Warning System',
    duration: 'May 2026 – Present',
    association: 'National Institute of Technology Jamshedpur',
    description:
      'Student dropout is a major challenge faced by educational institutions. EduShield AI is an AI-powered Early Warning System designed to identify students at risk of dropping out before the situation becomes critical. Using Machine Learning and Explainable AI (SHAP), the system predicts dropout risk, explains the factors influencing each prediction, and provides actionable recommendations for timely intervention.',
    features: [
      'Identifies student dropout risks across academic, attendance, behavioral, and financial factors',
      'SHAP explainability for interpretable risk predictions',
      'Interactive dashboard for risk analysis, visualization, and intervention recommendations',
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'SHAP', 'Streamlit'],
    github: 'https://github.com/basu0-1/EduShield_AI',
    demo: '',
    image: '',
  },
  {
    id: 'road-accident-analysis',
    title: 'Road Accident Analysis',
    duration: 'April 2026 – May 2026',
    description:
      'Built a dynamic and interactive Power BI dashboard to analyze road accident trends across India. Identified high-risk regions and key factors influencing accident severity, including weather, time, and road type. Used data visualization and DAX to transform complex data into actionable insights.',
    features: [],
    technologies: ['Microsoft Power BI', 'DAX'],
    contributors: ['Riya'],
    github: '',
    demo: '',
    image: '',
  },
  {
    id: 'modelmatch-ai',
    title: 'ModelMatch AI',
    subtitle: 'Machine Learning Model Comparison Platform',
    description:
      'Interactive platform for dataset exploration, machine learning model training, and performance comparison.',
    features: [
      'Interactive dataset exploration and machine learning model training',
      'Model evaluation and visualization workflows',
      'Comparative reporting features to identify the best-performing model',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'Plotly'],
    github: 'https://github.com/basu0-1/ModelMatch-AI',
    demo: '',
    image: '',
  },
  {
    id: 'sentiment-analysis',
    title: 'Sentiment Analysis',
    subtitle: 'NLP-based Text Sentiment Classification',
    description:
      'Text sentiment classification project built using natural language processing and machine learning techniques.',
    features: [
      'Text preprocessing pipeline for cleaning and preparing textual data',
      'Sentiment classification to identify opinions expressed in text',
    ],
    technologies: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn'],
    github: 'https://github.com/basu0-1/sentiment-analysis',
    demo: '',
    image: '',
  },
  {
    id: 'course-generator-coursebot',
    title: 'Course Generator (CourseBot)',
    description: '',
    features: [],
    technologies: [],
    contributors: ['Riya'],
    github: '',
    demo: '',
    image: '',
  },
  {
    id: 'voice-to-scripts-notes',
    title: 'Voice-to-Scripts Notes for Script Writing',
    description: '',
    features: [],
    technologies: ['Python', 'VS Code'],
    contributors: ['MD AMAN'],
    github: '',
    demo: '',
    image: '',
  },
];
