import { readFileSync } from 'fs';
import { join } from 'path';
import Handlebars from 'handlebars';

// Register helpers
Handlebars.registerHelper('json', (obj) => {
  if (!obj) return '{}';
  return JSON.stringify(obj, null, 2);
});

const templateCache = new Map<string, Handlebars.TemplateDelegate>();

function getTemplatePath(name: string): string {
  return join(__dirname, '..', '..', 'templates', `${name}.hbs`);
}

export function loadTemplate(name: string): Handlebars.TemplateDelegate {
  if (templateCache.has(name)) {
    return templateCache.get(name)!;
  }

  try {
    const path = getTemplatePath(name);
    const content = readFileSync(path, 'utf-8');
    const compiled = Handlebars.compile(content);
    templateCache.set(name, compiled);
    return compiled;
  } catch (error) {
    throw new Error(`Failed to load template '${name}': ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function renderTemplate(name: string, data: Record<string, unknown>): string {
  const template = loadTemplate(name);
  return template(data);
}

export function validateTemplate(name: string): void {
  try {
    loadTemplate(name);
  } catch (error) {
    throw new Error(`Template validation failed for '${name}': ${error instanceof Error ? error.message : String(error)}`);
  }
}
