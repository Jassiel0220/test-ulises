import * as yaml from 'js-yaml';

export function validateYAML(content: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  try {
    yaml.load(content);
    return { valid: true, errors: [] };
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    return { valid: false, errors };
  }
}

export function validateJSON(content: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  try {
    JSON.parse(content);
    return { valid: true, errors: [] };
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
    return { valid: false, errors };
  }
}
