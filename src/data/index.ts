export { achievementsList } from './achievements';
export { certificationsList } from './certifications';
export { educationList } from './education';
export { experienceList } from './experience';
export { personalInfo } from './personal';
export { projectsList } from './projects';
export { skillCategories } from './skills';

/**
 * Checks whether an optional text field (URL, date, credential ID, file path)
 * contains a non-empty value safe to render in the UI.
 */
export function hasValue(value?: string | null): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
