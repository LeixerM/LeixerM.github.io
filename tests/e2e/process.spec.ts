import { expect, test } from '@playwright/test';

/** Expected process steps, in collection order: title, QA scope tag and tool tags. */
const steps = [
  { title: 'Análisis de requerimientos', scope: 'QA Manual', tools: [] },
  { title: 'Diseño y ejecución', scope: 'QA Manual', tools: [] },
  { title: 'Datos y servicios', scope: 'Manual + Automation', tools: ['SQL', 'Postman', 'SoapUI'] },
  { title: 'Gestión de defectos', scope: 'QA Manual', tools: ['Jira', 'Azure DevOps', 'Trello'] },
  {
    title: 'Automatización',
    scope: 'QA Automation',
    tools: ['Playwright', 'Serenity BDD', 'Screenplay', 'Cucumber', 'Karate'],
  },
  {
    title: 'Integración continua y trabajo ágil',
    scope: 'QA Automation',
    tools: ['Jenkins', 'GitHub Actions', 'Scrum'],
  },
];

test.use({ reducedMotion: 'reduce' });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('process section "Cómo pruebo" sits between Proyectos and Experiencia', async ({ page }) => {
  const ids = await page.locator('main section[id]').evaluateAll((nodes) => nodes.map((n) => n.id));
  const index = ids.indexOf('proceso');
  expect(ids.slice(index - 1, index + 2)).toEqual(['proyectos', 'proceso', 'experiencia']);
  await expect(
    page.locator('section#proceso').getByRole('heading', { level: 2, name: 'Cómo pruebo' }),
  ).toBeVisible();
});

test('process section lists six numbered steps with scope and tool tags', async ({ page }) => {
  const items = page.locator('section#proceso').getByTestId('process-step');
  await expect(items).toHaveCount(steps.length);
  for (const [index, step] of steps.entries()) {
    const item = items.nth(index);
    await expect(item.getByRole('heading', { level: 3 })).toHaveText(step.title);
    await expect(item).toContainText(String(index + 1).padStart(2, '0'));
    await expect(item.getByTestId('process-scope')).toHaveText(step.scope);
    const tools = item.getByRole('list', { name: `Herramientas de ${step.title}` });
    if (step.tools.length === 0) {
      await expect(tools).toHaveCount(0);
    } else {
      await expect(tools.getByRole('listitem')).toHaveText(step.tools);
    }
  }
});
