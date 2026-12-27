import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("project details support keyboard, focus restoration and full calculator stack", async ({ page }) => {
  const opener = page.getByRole("button", { name: "Conhecer projeto: Calculadora de HP efetivo", exact: true });
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Calculadora de HP efetivo" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveClass(/is-visible/);
  expect(await dialog.evaluate(element => getComputedStyle(element).transitionDuration)).toContain("0.18s");
  await expect(dialog.getByRole("button", { name: "Fechar" })).toBeFocused();
  await expect(dialog.getByText("Web Workers", { exact: true })).toBeVisible();
  await expect(dialog.getByText("Supabase · protótipo A+", { exact: true })).toBeVisible();
  await opener.evaluate(element => element.focus());
  await expect(dialog.getByRole("button", { name: "Fechar" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveClass(/is-closing/);
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  await opener.click();
  await expect(page.getByRole("dialog")).toHaveClass(/is-visible/);
  await page.getByRole("button", { name: "Fechar" }).click();
  await expect(page.getByRole("dialog")).toHaveClass(/is-closing/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("portfolio presents only five selected projects including the featured one", async ({ page }) => {
  const grid = page.locator(".project-grid");
  await expect(grid.getByRole("article")).toHaveCount(4);
  await expect(grid.getByRole("heading", { level: 3 })).toHaveText([
    "Backend Cognitive Lab", "Nubank → Notion Sync", "Aim Log", "Calculadora de HP efetivo",
  ]);
  await expect(page.locator("#projeto-principal").getByRole("heading", { name: /Guild Fortress/ })).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/código-fonte (privado|público)|repositórios? privados?/i);
  for (const title of ["Agente de desenvolvimento com IA", "IDE de visualização de agentes", "Otimizador de Windows", "Bot de acompanhamento", "Portfólio pessoal", "Script de preparação pós-formatação"]) {
    await expect(page.getByRole("heading", { name: title, exact: true })).toHaveCount(0);
  }
  await expect(page.getByRole("group", { name: "Filtrar outros projetos por área" })).toHaveCount(0);
});

test("project details present useful links and omit unavailable previews", async ({ page }) => {
  const grid = page.locator(".project-grid");
  await grid.getByRole("button", { name: "Conhecer projeto: Aim Log" }).click();
  const aimDialog = page.getByRole("dialog", { name: "Aim Log" });
  await expect(aimDialog.getByText("Electron", { exact: true })).toBeVisible();
  await expect(aimDialog.getByRole("link", { name: "Ver aplicativo" }))
    .toHaveAttribute("href", "https://github.com/ppalvesp/aim-progress-app");
  await page.keyboard.press("Escape");
  await expect(aimDialog).toHaveCount(0);

  await grid.getByRole("button", { name: "Conhecer projeto: Nubank → Notion Sync" }).click();
  const syncDialog = page.getByRole("dialog", { name: "Nubank → Notion Sync" });
  await expect(syncDialog.getByRole("region", { name: "Capturas reais do projeto" })).toHaveCount(0);
  await expect(syncDialog.getByRole("link")).toHaveCount(0);
  await expect(syncDialog).not.toContainText(/código-fonte privado|repositório privado/i);
  await expect(syncDialog.getByText("Notion API", { exact: true })).toBeVisible();
});

test("navigation follows scrolling and page fits the viewport", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const nav = page.getByRole("navigation", { name: "Navegação principal" });
  for (const [label, section] of [["Destaque", "projeto-principal"], ["Estudos", "estudos"], ["Projetos", "projetos"], ["Sobre", "sobre"]]) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "location");
    expect(await page.locator(`#${section}`).evaluate(el => el.getBoundingClientRect().top))
      .toBeGreaterThanOrEqual(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("contact exposes the professional email and both resume formats, not a personal telephone", async ({ page }) => {
  const about = page.locator("#sobre");
  await expect(about.getByRole("heading", { name: "Contato" })).toBeVisible();
  await expect(about.getByRole("link", { name: "ppalvesp.med@gmail.com" }))
    .toHaveAttribute("href", "mailto:ppalvesp.med@gmail.com");
  await expect(about.locator('a[href^="tel:"]')).toHaveCount(0);
  await expect(about.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/pedro-paulo-alves-pessoa-9ba343368/");
  const pdf = about.getByRole("link", { name: "Currículo em PDF" });
  const docx = about.getByRole("link", { name: "Currículo em DOCX" });
  await expect(pdf).toHaveAttribute("href", "/curriculo/Pedro-Paulo-Pessoa-Curriculo.pdf");
  await expect(docx).toHaveAttribute("href", "/curriculo/Pedro-Paulo-Pessoa-Curriculo.docx");
  for (const link of [pdf, docx]) {
    const response = await page.request.get(await link.getAttribute("href"));
    expect(response.ok()).toBeTruthy();
  }
});

test("case studies open independently and describe attribution and results", async ({ page }) => {
  const cases = page.locator("#estudos");
  await expect(cases.locator("details")).toHaveCount(3);
  for (const name of ["Guild Fortress Portal", "Backend Cognitive Lab", "Nubank → Notion Sync"]) {
    const card = cases.locator("details").filter({has: page.getByRole("heading",{name,exact:true})});
    await card.locator("summary").click();
    await expect(card).toHaveAttribute("open", "");
    await expect(card.getByRole("heading",{name:"Resultados e validação"})).toBeVisible();
    await card.locator("summary").click();
    await expect(card).not.toHaveAttribute("open", "");
  }
});

test("featured Guild Fortress describes collaboration and verified evidence without linking private repositories", async ({ page }) => {
  const section = page.locator("#projeto-principal");
  await expect(section.getByRole("heading", { name: /Guild Fortress/ })).toBeVisible();
  await expect(section.getByRole("img", {name:/Interface real de acesso ao Guild Fortress/})).toBeVisible();
  await expect(section.getByText(/Frontend próprio/)).toBeVisible();
  await section.getByRole("button", { name: "Conhecer projeto: Guild Fortress Portal" }).click();
  const dialog = page.getByRole("dialog", { name: "Guild Fortress Portal" });
  await expect(dialog.getByRole("heading", { name: "Minha contribuição" })).toBeVisible();
  await expect(dialog.getByText(/contribuí para o backend existente/)).toBeVisible();
  await expect(dialog.getByText(/Duas pull requests/)).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Ver repositório" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("recent technical projects include verifiable evidence and keep private data private", async ({ page }) => {
  await page.getByRole("button", { name: "Conhecer projeto: Backend Cognitive Lab" }).click();
  const lab = page.getByRole("dialog");
  await expect(lab.getByText("JWT", { exact: true })).toBeVisible();
  await expect(lab.getByRole("link", { name: "Ver repositório" })).toHaveAttribute("href", "https://github.com/ppalvesp/backend-cognitive-lab");
  await page.keyboard.press("Escape");
  await expect(lab).toHaveCount(0);
  await page.getByRole("button", { name: "Conhecer projeto: Nubank → Notion Sync" }).click();
  const sync = page.getByRole("dialog");
  await expect(sync.getByText(/Sete testes de regressão aprovados/)).toBeVisible();
  await expect(sync.getByRole("link")).toHaveCount(0);
});

test("each selected project communicates a distinct technical capability", async ({ page }) => {
  const grid = page.locator(".project-grid");
  for (const [title, description] of [
    ["Backend Cognitive Lab", /autenticação de usuários/],
    ["Nubank → Notion Sync", /prevenção de duplicidades e recuperação de falhas/],
    ["Aim Log", /importação automatizada de resultados/],
    ["Calculadora de HP efetivo", /processamento paralelo de cálculos/],
  ]) {
    await expect(grid.getByRole("article").filter({ has: page.getByRole("heading", { name: title, exact: true }) })).toContainText(description);
  }
});

test("real screenshot gallery switches captures and serves valid images", async ({ page }) => {
  await page.getByRole("button", { name: "Conhecer projeto: Calculadora de HP efetivo", exact: true }).click();
  const dialog = page.getByRole("dialog");
  const gallery = dialog.getByRole("region", { name: "Capturas reais do projeto" });
  const image = gallery.getByRole("img");
  await expect(image).toHaveAttribute("src", "/previews/calculator-builder.png");
  await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  await gallery.getByRole("button", { name: "Captura 2" }).click();
  await expect(image).toHaveAttribute("src", "/previews/calculator-combat.png");
  await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  await expect(gallery.getByRole("link", { name: "Abrir captura em tamanho original" }))
    .toHaveAttribute("href", "/previews/calculator-combat.png");
  await expect(gallery.locator("figcaption")).toContainText("valores iniciais");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Conhecer projeto: Calculadora de HP efetivo", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("img")).toHaveAttribute("src", "/previews/calculator-builder.png");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("portfolio index opens the relevant case study", async ({ page }) => {
  const index = page.getByRole("complementary", { name: "Seleção de trabalhos" });
  await expect(index).toBeVisible();
  await index.getByRole("link", { name: /Backend Cognitive Lab/ }).click();
  const study = page.locator("#caso-backend-cognitive-lab");
  await expect(study).toHaveAttribute("open", "");
  await expect(study.getByRole("heading", { name: "Resultados e validação" })).toBeVisible();
  await expect(study.locator("summary")).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("explore link navigates with normal motion and changes the anchor", async ({ page }) => {
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
  const projectsSection = page.locator("#projetos");
  await page.getByRole("link", { name: /Explorar projetos/ }).click();
  await expect(projectsSection).toBeFocused();
  await expect.poll(() => projectsSection.evaluate(el => el.getBoundingClientRect().top)).toBeLessThan(200);
  await expect(page).toHaveURL(/#projetos$/);
});

test("reduced motion removes scrolling and dialog transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.getByRole("link", { name: /Explorar projetos/ }).click();
  await expect(page.locator("#projetos")).toBeFocused();
  await expect.poll(() => page.locator("#projetos").evaluate(el => el.getBoundingClientRect().top)).toBeLessThan(200);
  await page.getByRole("button", { name: "Conhecer projeto: Calculadora de HP efetivo" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveCSS("transition-duration", "0s");
  await expect(dialog.getByRole("img")).toHaveAttribute("src", "/previews/calculator-builder.png");
  await dialog.getByRole("button", { name: "Captura 2" }).click();
  await expect(dialog.getByRole("img")).toHaveAttribute("src", "/previews/calculator-combat.png");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});
