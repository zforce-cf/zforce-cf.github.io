import { readFile } from "node:fs/promises";

const files = {
  html: await readFile(new URL("../index.html", import.meta.url), "utf8"),
  css: await readFile(new URL("../styles.css", import.meta.url), "utf8"),
  js: await readFile(new URL("../script.js", import.meta.url), "utf8"),
  brandHtml: await readFile(new URL("../marca.html", import.meta.url), "utf8"),
  brandCss: await readFile(new URL("../marca.css", import.meta.url), "utf8"),
};

const headerMarkup = files.html.match(/<header class="site-header"[\s\S]*?<\/header>/)?.[0] ?? "";
const fridaySchedule = files.js.match(/\{\s*label: "Sexta",[\s\S]*?\n\s*\},/)?.[0] ?? "";

const checks = [
  ["document language", files.html.includes('lang="pt-BR"')],
  ["single H1", (files.html.match(/<h1\b/g) || []).length === 1],
  ["approved hero copy", ["hero-title__primary\">MAIS QUE TREINO.", "hero-title__accent\">PERTENCIMENTO.", "Cada pessoa tem seu ritmo, sua história e seu motivo"].every((copy) => files.html.includes(copy))],
  ["provided hero photograph", files.html.includes('src="./assets/photos/zforce-community-hero.jpg"') && files.html.includes('alt="Comunidade ZFORCE reunida no box após o treino"') && !files.html.includes("Fotografia real do box pendente")],
  ["provided box photograph", files.html.includes('src="./assets/photos/zforce-box-exterior.png"') && files.html.includes('alt="Fachada da ZFORCE em Joinville"') && !files.html.includes("FOTO DO BOX") && !files.html.includes("Fotografia institucional pendente")],
  ["required sections", ["inicio", "sobre", "horarios", "convenios", "localizacao", "comece"].every((id) => files.html.includes(`id="${id}"`))],
  ["team placeholder section removed", !files.html.includes('id="equipe"') && !files.html.includes("FOTO PENDENTE") && !files.js.includes("renderTeam") && !files.css.includes(".team-card")],
  ["accepted partners", ["Wellhub", "TotalPass"].every((partner) => files.html.includes(partner))],
  ["official partner links", ["https://wellhub.com/pt-br/search/partners/zforce-crossfit-costa-e-silva-joinville/", "https://totalpass.com/br/academias/cf-zforce/"].every((url) => files.html.includes(url))],
  ["file protocol compatible script", /<script defer src="\.\/script\.js(?:\?v=[\w-]+)?"><\/script>/.test(files.html)],
  ["business address", files.js.includes("R. Marquês de Olinda, 555")],
  ["business phone and WhatsApp", files.js.includes("5547992011668") && files.js.includes("(47) 99201-1668")],
  ["official Instagram", files.js.includes("https://www.instagram.com/zforce_cf")],
  ["official Maps link", files.js.includes("https://maps.app.goo.gl/T2kc2B1KucH5aNNv7")],
  ["official embedded map", files.html.includes('class="map-embed"') && files.html.includes("Zforce,+R.+Marqu%C3%AAs+de+Olinda,+555,+Joinville,+SC") && files.html.includes('loading="lazy"') && !files.html.includes("MAPA PENDENTE")],
  ["provided weekly schedules", ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"].every((day) => files.js.includes(`label: "${day}"`))],
  ["functional class schedule", (files.js.match(/08:00 • 09:00 — FUNCIONAL/g) || []).length === 3],
  ["Friday last class starts at 19:30", fridaySchedule.includes("19:30 • 20:30") && !fridaySchedule.includes("20:30 • 21:30")],
  ["weekly schedule matrix", ["schedule-table", "HORÁRIO"].every((token) => files.js.includes(token)) && ["schedule-pill--training", "schedule-pill--functional"].every((token) => files.css.includes(token)) && !files.js.includes("schedule-card")],
  ["schedule rows use one subtle uniform separation", files.css.includes("border-spacing: 0") && files.css.includes("border-bottom: 7px solid var(--blue-deep)") && files.css.includes(".schedule-table tbody tr:last-child > *")],
  ["schedule class blocks fill the cells", files.css.includes("width: min(100%, 176px)") && files.css.includes("min-height: 34px") && files.css.includes("border-radius: 4px")],
  ["schedule columns remain visually structured", files.css.includes("box-shadow: inset 1px 0 rgba(255, 255, 255, 0.08)")],
  ["functional schedule accent", files.css.includes("--functional: #A583CE") && files.css.includes("background: var(--functional)")],
  ["H schedule and color", files.css.includes("--h: #6EDE7A") && [...files.js.matchAll(/times: \[([^\]]+)\]/g)].map(([, slots]) =>
    [...slots.matchAll(/"(\d{2}:\d{2}) — H"/g)].map(([, time]) => time).join(",")
  ).join("|") === "08:00,10:00|08:00,10:00,12:00,20:30|08:00,10:00|08:00,10:00,12:00,20:30|08:00,10:00||08:00"],
  ["current TotalPass listing only", ![files.html, files.brandHtml, files.js].some(source => source.includes("totalpass.com/br/academias/zforce-crossfit/"))],
  ["schedule uses only confirmed modalities", ["CROSS TRAINING", "FUNCIONAL"].every((label) => files.js.includes(label)) && !files.js.includes("AULÃO")],
  ["mobile schedule keeps hours visible while scrolling", files.css.includes("position: sticky") && files.css.includes("overflow-x: auto") && files.css.includes("::-webkit-scrollbar")],
  ["IntersectionObserver", files.js.includes("IntersectionObserver")],
  ["reduced motion", files.css.includes("prefers-reduced-motion")],
  ["minimum viewport", files.css.includes("min-width: 320px")],
  ["text-only fixed navigation", headerMarkup.includes('class="header-nav"') && !headerMarkup.includes("<svg") && files.css.includes("position: fixed")],
  ["compact text mobile navigation", files.css.includes(".nav-action:nth-child(n + 3)")],
  ["institutional brand link stays discreet", !headerMarkup.includes("marca.html") && files.html.includes(">Marca institucional</a>")],
  ["continuous wide-screen flow", files.css.includes("Mantém o mesmo fluxo editorial") && files.css.includes("overflow-y: auto") && files.css.includes(".page-shell {\n    display: block;\n    height: auto;\n    overflow: visible;")],
  ["quick action icons", (files.html.match(/class="quick-actions__icon"/g) || []).length === 4 && !files.html.includes('class="quick-actions__icon" aria-hidden="true">01')],
  ["final CTA links visible", ["Instagram", "WhatsApp", "Localização", "Marca institucional"].every((label) => files.html.includes(`>${label}</a>`)) && !files.css.includes(".footer-links a:not(")],
  ["institutional final CTA", files.html.includes("cta-brand-logo") && files.html.includes('id="cta-title">PRONTO PARA<span>COMEÇAR?</span>') && files.css.includes(".cta-brand-logo")],
  ["section numbers removed", !files.html.includes("section-index") && !files.css.includes(".section-index")],
  ["no hamburger", !files.html.toLowerCase().includes("hamburger")],
  ["official vector logo assets", files.html.includes("assets/brand/logo_h_equal_white.svg") && files.html.includes("assets/brand/symbol_white.svg") && !files.html.includes("assets/brand/logo_h_equal_white.png")],
  ["brand presentation link", files.html.includes('href="./marca.html"')],
  ["brand presentation structure", ["assinaturas", "cores", "tipografia", "applications-title"].every((id) => files.brandHtml.includes(`id="${id}"`))],
  ["approved brand hero copy", files.brandHtml.includes("APRESENTAÇÃO<br /><span>INSTITUCIONAL</span>") && !files.brandHtml.includes("FORÇA QUE<br /><span>ORIENTA.</span>")],
  ["approved brand application copy", files.brandHtml.includes("MAIS QUE TREINO.<br /><span>PERTENCIMENTO.</span>")],
  ["all official vector brand assets", ["avatar_round.svg", "avatar_square.svg", "logo_h_equal_blue.svg", "logo_h_equal_graphite.svg", "logo_h_equal_white.svg", "logo_vertical_blue.svg", "symbol_blue.svg", "symbol_graphite.svg", "symbol_white.svg", "word_blue.svg", "word_graphite.svg", "word_white.svg"].every((asset) => files.brandHtml.includes(asset))],
  ["brand downloads in SVG, PNG and JPG", (files.brandHtml.match(/class="asset-downloads"/g) || []).length === 12 && (files.brandHtml.match(/class="asset-download"/g) || []).length === 36 && ["svg", "png", "jpg"].every((extension) => (files.brandHtml.match(new RegExp(`href="\\./assets/brand/[^\"]+\\.${extension}" download`, "g")) || []).length === 12)],
  ["updated brand accents", [files.css, files.brandCss].every((css) => css.includes("#d7e9fb") && css.includes("#6ca4da")) && files.brandHtml.includes("CMYK 14 7 0 2")],
  ["single fixed site palette", !files.html.includes("data-color-theme-toggle") && !files.js.includes("URLSearchParams") && !files.css.includes("data-color-theme") && !files.brandCss.includes("data-color-theme") && !files.brandHtml.includes("marca.js")],
  ["alternative palette values", ["#F7D2E3", "RGB 247 210 227", "CMYK 0 15 8 3", "#6B5A94", "RGB 107 90 148", "CMYK 28 39 0 42"].every((value) => files.brandHtml.includes(value))],
  ["brand presentation responsive", files.brandCss.includes("@media (max-width: 520px)") && files.brandCss.includes("min-width: 320px")],
  ["brand mobile hero scale", files.brandCss.includes("font-size: clamp(40px, 12.5vw, 58px)")],
  ["brand section numbers removed", !files.brandHtml.includes('class="section-number"') && !files.brandCss.includes(".section-number")],
  ["schedule times match partner text size", files.css.slice(files.css.indexOf(".schedule-table tbody th"), files.css.indexOf("}", files.css.indexOf(".schedule-table tbody th"))).includes("font-size: 15px")],
];

const failed = checks.filter(([, passed]) => !passed);
checks.forEach(([name, passed]) => console.log(`${passed ? "PASS" : "FAIL"} ${name}`));

if (failed.length) {
  process.exitCode = 1;
} else {
  console.log(`\n${checks.length} checks passed.`);
}
