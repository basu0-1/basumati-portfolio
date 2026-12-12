import type { ProjectItem } from '../types/portfolio';

export const projectsList: ProjectItem[] = [
  {
    id: 'edushield-ai',
    title: 'EduShield AI',
    subtitle: 'Student Dropout Prediction and Early Warning System',
    description:
      'ML-based system to identify student dropout risks using academic, attendance, behavioral, and financial factors.',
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
];
