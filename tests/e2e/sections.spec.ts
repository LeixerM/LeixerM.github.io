import { expect, test } from '@playwright/test';

const sections = [
  { id: 'proceso', heading: 'Cómo pruebo' },
  { id: 'experiencia', heading: 'Experiencia' },
  { id: 'habilidades', heading: 'Habilidades' },
  { id: 'educacion', heading: 'Educación' },
  { id: 'certificaciones', heading: 'Certificaciones' },
  { id: 'contacto', heading: 'Contacto' },
];

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('hero shows the name as h1, a level-2 heading and the call to action buttons', async ({
  page,
}) => {
  const hero = page.locator('section#inicio');
  await expect(hero).toBeVisible();
  await expect(hero.getByRole('heading', { level: 1 })).toHaveText('Leixer Molina');
  await expect(hero.getByRole('heading', { level: 2 })).toBeVisible();
  await expect(hero.getByRole('link', { name: /contactar/i })).toBeVisible();
  await expect(hero.getByRole('link', { name: /descargar cv/i })).toBeVisible();
});

test('hero is oriented to QA Manual and QA Automation roles', async ({ page }) => {
  const hero = page.locator('section#inicio');
  await expect(hero.getByRole('heading', { level: 2 })).toHaveText('QA Manual & QA Automation');
  await expect(hero).toContainText('Ingeniero de Software certificado ISTQB CTFL 4.0');
  const reports = hero.getByRole('link', { name: /ver reportes de pruebas/i });
  await expect(reports).toBeVisible();
  await expect(reports).toHaveAttribute('href', '#proyectos');
});

test('hero shows three key facts: experience, ISTQB and automated tests', async ({ page }) => {
  const facts = page.locator('section#inicio').getByTestId('hero-fact');
  await expect(facts).toHaveCount(3);
  await expect(facts.nth(0)).toContainText('5+');
  await expect(facts.nth(0)).toContainText(/banca, telecomunicaciones y salud/i);
  await expect(facts.nth(1)).toContainText('ISTQB');
  await expect(facts.nth(1)).toContainText('CTFL 4.0');
  // 23 + 13 + 6 automated tests across the published projects.
  await expect(facts.nth(2)).toContainText('42');
  await expect(facts.nth(2)).toContainText(/pruebas automatizadas/i);
});

test('hero shows the profile photo, fully loaded', async ({ page }) => {
  const photo = page.locator('section#inicio').getByRole('img', { name: 'Foto de Leixer Molina' });
  await expect(photo).toBeVisible();
  await expect(photo).toHaveJSProperty('complete', true);
  const naturalWidth = await photo.evaluate((img: HTMLImageElement) => img.naturalWidth);
  expect(naturalWidth).toBeGreaterThan(0);
});

for (const { id, heading } of sections) {
  test(`section #${id} is rendered with its "${heading}" heading`, async ({ page }) => {
    const section = page.locator(`section#${id}`);
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
    await expect(section.getByRole('heading', { level: 2, name: heading })).toBeVisible();
  });
}

test('every experience entry is rendered', async ({ page }) => {
  const experience = page.locator('section#experiencia');
  const entries = experience.getByTestId('experience-entry');
  await expect(entries).toHaveCount(3);
  for (const company of ['SONDA', 'Manpower Group', 'SQA S.A.']) {
    await expect(experience.getByText(company, { exact: true })).toBeVisible();
  }
  await expect(entries.first()).toContainText('Nov 2025 – Dic 2026');
  await expect(experience).not.toContainText('Presente');
});

const experienceEntries = [
  {
    company: 'SONDA',
    sectors: ['Salud'],
    summary:
      'Análisis de requerimientos y pruebas funcionales, smoke, de regresión e integración en el sector salud (incapacidades médicas y afiliación EPS), con automatización en Playwright para generar data de prueba y validar reglas de negocio.',
    keyHighlights: [
      'Automatización de pruebas en Playwright para generar data de prueba y validar reglas de negocio.',
      'Ejecución y mantenimiento de casos de prueba funcionales, smoke, regresión e integración.',
      'Pruebas de incapacidades médicas y contratos de afiliación EPS.',
    ],
    tech: ['Playwright', 'Postman', 'SoapUI', 'Azure DevOps'],
    // A full-only highlight: kept in content, never rendered on the card.
    fullOnlyHighlight: 'Análisis de requerimientos funcionales para el diseño de casos de prueba.',
  },
  {
    company: 'Manpower Group',
    sectors: ['Banca'],
    summary:
      'Automatización de pruebas con Serenity BDD, Java, Cucumber y Jenkins para transferencias internacionales y créditos de libre inversión en app móvil y web, con data de prueba vía SQL e integración con COBIS.',
    keyHighlights: [
      'Automatización de pruebas con Serenity BDD, Java, Cucumber y Jenkins.',
      'Generación de data de prueba con SQL y pruebas de integración con COBIS.',
      'Pruebas funcionales, smoke, regresión e integración de transferencias internacionales y créditos de libre inversión en app móvil y web.',
    ],
    tech: ['Serenity BDD', 'Java', 'Cucumber', 'Jenkins', 'SQL', 'COBIS', 'Trello', 'Google Suite'],
    fullOnlyHighlight: 'Registro, documentación y seguimiento de defectos en Google Suite y Trello.',
  },
  {
    company: 'SQA S.A.',
    sectors: ['Banca', 'Telecomunicaciones'],
    summary:
      'Validación de APIs REST y SOAP con Postman y SoapUI, y pruebas funcionales, de regresión e integración para Dale! (tarjeta de crédito, transferencias, IVR) y Movistar, con SQL, AWS DynamoDB, Jira y Scrum.',
    keyHighlights: [
      'Validación de servicios REST y SOAP con Postman y SoapUI.',
      'Generación de data de prueba con SQL y pruebas de integración con AWS DynamoDB.',
      'Pruebas de gestión de tarjeta de crédito, transferencias e IVR en App Dale! y web, en equipos ágiles bajo Scrum.',
    ],
    tech: ['REST', 'SOAP', 'Postman', 'SoapUI', 'SQL', 'Jira', 'AWS DynamoDB', 'Scrum'],
    fullOnlyHighlight: 'Registro, documentación y seguimiento de defectos en Jira.',
  },
];

test('each experience entry shows sectors, summary, 3 key highlights and tech tags, not the full highlights', async ({
  page,
}) => {
  const entries = page.locator('section#experiencia').getByTestId('experience-entry');
  await expect(entries).toHaveCount(experienceEntries.length);
  for (const [index, entryData] of experienceEntries.entries()) {
    const { company, sectors, summary, keyHighlights, tech, fullOnlyHighlight } = entryData;
    const entry = entries.nth(index);
    await expect(entry).toContainText(company);
    await expect(entry.getByRole('list', { name: 'Sectores' }).getByRole('listitem')).toHaveText(
      sectors,
    );
    await expect(entry.getByText(summary, { exact: true })).toBeVisible();
    const keyList = entry.getByTestId('experience-key-highlights');
    await expect(keyList).toBeVisible();
    await expect(keyList.getByRole('listitem')).toHaveText(keyHighlights);
    await expect(entry.getByRole('list', { name: 'Tecnologías' }).getByRole('listitem')).toHaveText(
      tech,
    );
    await expect(entry).not.toContainText(fullOnlyHighlight);
    // The only list items allowed inside a card are sectors, key highlights and tech tags.
    await expect(
      entry.locator(
        'li:not([aria-label="Sectores"] > li):not([data-testid="experience-key-highlights"] > li):not([aria-label="Tecnologías"] > li)',
      ),
    ).toHaveCount(0);
  }
});

test('education lists three entries', async ({ page }) => {
  await expect(page.locator('section#educacion').getByTestId('education-entry')).toHaveCount(3);
});

test('certifications lists exactly three entries', async ({ page }) => {
  const certifications = page.locator('section#certificaciones').getByTestId('certification');
  await expect(certifications).toHaveCount(3);
  await expect(certifications.first()).toContainText('ISTQB');
});

test('skills show technical, professional and personal groups', async ({ page }) => {
  const skills = page.locator('section#habilidades');
  for (const group of ['Técnicas', 'Profesionales', 'Personales']) {
    await expect(skills.getByRole('heading', { level: 3, name: group })).toBeVisible();
  }
  await expect(skills.getByText('Playwright', { exact: true })).toBeVisible();
});

test('contact section exposes email, phone, LinkedIn and GitHub links', async ({ page }) => {
  const contact = page.locator('section#contacto');
  await expect(contact.locator('a[href="mailto:Leixer.gmv@hotmail.com"]')).toBeVisible();
  await expect(contact.locator('a[href="tel:+573183687791"]')).toBeVisible();
  await expect(
    contact.locator('a[href="https://www.linkedin.com/in/leixer-molina/"]'),
  ).toBeVisible();
  await expect(contact.locator('a[href="https://github.com/LeixerM"]')).toBeVisible();
});
