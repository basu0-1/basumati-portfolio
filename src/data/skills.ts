import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming',
    skills: ['Python', 'SQL'],
  },
  {
    id: 'data-science',
    category: 'Data Science',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  },
  {
    id: 'machine-learning',
    category: 'Machine Learning',
    skills: [
      'Regression',
      'Classification',
      'Clustering',
      'Feature Engineering',
      'Model Evaluation',
      'Explainable AI',
    ],
  },
  {
    id: 'ai-development',
    category: 'AI & Development',
    skills: ['Generative AI', 'RAG', 'LLM Fundamentals', 'Streamlit', 'React'],
  },
  {
    id: 'databases',
    category: 'Databases',
    skills: ['SQLite', 'MySQL'],
  },
  {
    id: 'tools',
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Power BI', 'Excel'],
  },
];
