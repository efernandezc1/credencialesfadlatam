import { t as __exportAll } from "./compiler_mvVFcg0b.mjs";
import { C as createAstro, _ as renderHead, a as renderComponent, f as renderTemplate, g as maybeRenderHead, l as renderSlot, n as renderScript, o as Fragment, v as addAttribute, w as createComponent, x as unescapeHTML } from "./server_CxqNCoH5.mjs";
//#region src/layouts/BaseLayout.astro
createAstro("https://astro.build");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { title = "", description = "" } = Astro.props;
	return renderTemplate`<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description"${addAttribute(description, "content")}><title>${title}</title><link rel="icon" type="image/webp" href="/images/logos/Isotipo_fadlatam.orig.webp"><link rel="apple-touch-icon" href="/images/logos/Isotipo_fadlatam.orig.webp"><script src="https://code.iconify.design/iconify-icon/2.3.0/iconify-icon.min.js"><\/script>${renderHead($$result)}</head><body>${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "C:/wamp64/www/credencialesFusion/src/layouts/BaseLayout.astro", void 0);
//#endregion
//#region src/data/scenes.ts
var SCENES = [
	{
		id: "vision",
		weight: 1,
		fx: "deep"
	},
	{
		id: "integra",
		weight: 3.2,
		fx: "deep"
	},
	{
		id: "nosotros",
		weight: .85,
		fx: "iris"
	},
	{
		id: "industrias",
		weight: 1.6,
		fx: "warp"
	},
	{
		id: "operamos",
		weight: .85,
		fx: "curtain"
	},
	{
		id: "enfoque",
		weight: .9,
		fx: "slices"
	},
	{
		id: "servcards",
		weight: 1.5,
		fx: "deep"
	},
	{
		id: "generamos",
		weight: .85,
		fx: "flip"
	},
	{
		id: "resultados",
		weight: 1,
		fx: "iris"
	},
	{
		id: "proceso",
		weight: 1.15,
		fx: "deep"
	},
	{
		id: "designthinking",
		weight: .9,
		fx: "flip"
	},
	{
		id: "partners",
		weight: .9,
		fx: "slices"
	},
	{
		id: "sincronizacion",
		weight: 1,
		fx: "curtain"
	},
	{
		id: "gestion",
		weight: 1,
		fx: "iris"
	},
	{
		id: "ecosistema",
		weight: .85,
		fx: "warp"
	},
	{
		id: "marcas",
		weight: .9,
		fx: "curtain"
	},
	{
		id: "finalcover",
		weight: 1,
		fx: "arrival"
	}
];
SCENES.reduce((s, p) => s + p.weight, 0);
var SCENE_COUNT = SCENES.length;
//#endregion
//#region src/data/content.ts
/** Menú lateral — una entrada por cada escena en SCENES. No es contenido editorial. */
var sceneMenu = [
	{
		id: "vision",
		label: "Visión"
	},
	{
		id: "integra",
		label: "Integra"
	},
	{
		id: "nosotros",
		label: "Agencia"
	},
	{
		id: "industrias",
		label: "Industrias"
	},
	{
		id: "operamos",
		label: "Operamos"
	},
	{
		id: "enfoque",
		label: "Enfoque"
	},
	{
		id: "servcards",
		label: "Servicios"
	},
	{
		id: "generamos",
		label: "Generamos"
	},
	{
		id: "resultados",
		label: "Resultados"
	},
	{
		id: "proceso",
		label: "Proceso"
	},
	{
		id: "designthinking",
		label: "Design Thinking"
	},
	{
		id: "partners",
		label: "Diferenciación"
	},
	{
		id: "sincronizacion",
		label: "Sincronización"
	},
	{
		id: "gestion",
		label: "Gestión AI"
	},
	{
		id: "ecosistema",
		label: "Ecosistema"
	},
	{
		id: "marcas",
		label: "Clientes"
	},
	{
		id: "finalcover",
		label: "Cierre"
	}
];
//#endregion
//#region src/components/SideMenu.astro
var $$SideMenu = createComponent(($$result, $$props, $$slots) => {
	const items = sceneMenu.map((item) => ({
		...item,
		index: SCENES.findIndex((s) => s.id === item.id)
	})).filter((item) => item.index >= 0);
	const n = items.length;
	return renderTemplate`${maybeRenderHead($$result)}<div id="side-nav" aria-label="Navegación de secciones"><nav id="side-menu"${addAttribute(`--n: ${n}`, "style")}>${items.map((item, i) => renderTemplate`<a${addAttribute(`#${item.id}`, "href")}${addAttribute(item.index, "data-idx")}${addAttribute(item.id, "data-id")}${addAttribute(i, "data-menu-i")}${addAttribute([{ "is-on": i === 0 }], "class:list")}><span class="sm-num" aria-hidden="true">${i + 1}</span><span class="sm-meta"><span class="sm-dash" aria-hidden="true"></span><span class="sm-label">${item.label}</span></span></a>`)}</nav></div>`;
}, "C:/wamp64/www/credencialesFusion/src/components/SideMenu.astro", void 0);
//#endregion
//#region src/components/SiteChrome.astro
createAstro("https://astro.build");
var $$SiteChrome = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteChrome;
	const { brand = "" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<!-- Degradado #page-bg retirado: el video de fondo acompaña todo el scroll --><div id="page-bg" aria-hidden="true" hidden></div><div id="hero-video-bg" aria-hidden="true"><video id="hero-bg-video" src="/video/FAD_Isotipo_Fondo_FHD_20s_SOBRE_AZUL.mp4" playsinline muted loop autoplay preload="auto"></video></div><div id="universe-particles" aria-hidden="true"><canvas id="galaxy-canvas"></canvas></div><div id="cursor" aria-hidden="true"><span class="cursor-ring"></span><span class="cursor-dot"></span></div><div class="scroll-progress" aria-hidden="true"><span id="scroll-progress-bar"></span></div><header class="site-header" id="site-header"><a href="#" class="site-brand"><img src="/images/logos/fadlatam_logo_full_1.webp"${addAttribute(brand, "alt")} width="200" height="65" decoding="async"></a></header><div class="scroll-hint" id="scroll-hint" aria-hidden="true"><span>scroll</span><span>to explore</span><div class="scroll-hint-line"><i></i></div></div><div class="kbd-hint" id="kbd-hint"><button type="button" class="kbd-hint-btn" id="kbd-hint-btn" aria-expanded="false" aria-controls="kbd-hint-panel" title="Atajos de teclado"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2.5" stroke="currentColor" stroke-width="1.6"></rect><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button><div class="kbd-hint-panel" id="kbd-hint-panel" hidden><p class="kbd-hint-title">Atajos de teclado</p><ul><li><span class="kbd-keys"><kbd>↑</kbd><kbd>↓</kbd></span> Navegar secciones</li><li><span class="kbd-keys"><kbd>←</kbd><kbd>→</kbd></span> Anterior / siguiente sección</li><li><span class="kbd-keys"><kbd>→</kbd></span> Integra / Industrias: siguiente palabra</li></ul></div></div><div class="scene-counter" id="scene-counter" aria-hidden="true"><span id="scene-current">01</span><span class="scene-counter-sep">/</span><span id="scene-total">${String(SCENE_COUNT).padStart(2, "0")}</span></div>${renderComponent($$result, "SideMenu", $$SideMenu, {})}<!-- Solo mobile: experiencia bloqueada --><div id="mobile-gate" role="dialog" aria-modal="true" aria-labelledby="mobile-gate-title"><div class="mobile-gate-inner"><p class="mobile-gate-brand">FAD<span>LATAM</span></p><h1 id="mobile-gate-title" class="mobile-gate-title">Experiencia solo en desktop</h1><p class="mobile-gate-msg">Esta credencial web está diseñada para verse en computadora. Ábrela desde un escritorio para explorar la experiencia completa.</p></div></div>`;
}, "C:/wamp64/www/credencialesFusion/src/components/SiteChrome.astro", void 0);
//#endregion
//#region src/components/Intro.astro
createAstro("https://astro.build");
var $$Intro = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Intro;
	const { cards = [], brand = "" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div id="intro"><div class="layer scene-bg"></div><div class="layer shapes" id="shapes"></div><div class="layer panel pain"><h2>Muchas empresas invierten en marketing digital sin claridad sobre qué <span class="grad-pink">genera resultados:</span></h2><div class="paincards">${cards.map((text) => renderTemplate`<div class="pcard2"><span class="o"></span>${text}</div>`)}</div></div><div class="layer panel result"><h2>El resultado: <span class="grad-pink">inversión dispersa y bajo retorno.</span></h2></div><div class="layer cover-bg"></div><div class="layer cover-fx" id="coverFx"></div><div class="layer cover-ct"><div class="tagline">Marketing diseñado para crecer<br>con data y tecnología</div><div class="logo"><img class="logo-img logo-anim" src="/images/logos/fadlatam_logo_full_1.webp"${addAttribute(brand, "alt")} width="1514" height="494" decoding="async"></div><div class="baseline"></div></div><div id="portal" aria-hidden="true"><video id="intro-video" class="portal-video" src="/video/video_fad_latam.webm" playsinline preload="auto" loop muted autoplay></video></div></div>`;
}, "C:/wamp64/www/credencialesFusion/src/components/Intro.astro", void 0);
//#endregion
//#region src/components/ui/Panel.astro
createAstro("https://astro.build");
var $$Panel = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Panel;
	const { id, class: className = "", transition, bgIntensity } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(id, "id")}${addAttribute(["panel", className], "class:list")}${addAttribute(bgIntensity, "data-fx")}${addAttribute(transition, "data-transition")}>${renderSlot($$result, $$slots["default"])}</section>`;
}, "C:/wamp64/www/credencialesFusion/src/components/ui/Panel.astro", void 0);
//#endregion
//#region src/components/ui/Eyebrow.astro
createAstro("https://astro.build");
var $$Eyebrow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Eyebrow;
	const { class: className = "", style } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["eyebrow2", className], "class:list")}${addAttribute(style, "style")}>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/wamp64/www/credencialesFusion/src/components/ui/Eyebrow.astro", void 0);
//#endregion
//#region src/components/sections/VisionSection.astro
createAstro("https://astro.build");
var $$VisionSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$VisionSection;
	const { section = {} } = Astro.props;
	const lines = section.lines ?? [];
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, { "id": "vision" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="vis-img parallax-soft"></div><div class="vis-body">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "style": "margin-bottom:18px" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}<h2 class="vh">${lines.map((line, i) => renderTemplate`<span><b${addAttribute(i === 1 ? "it" : void 0, "class")}>${line}</b></span>`)}</h2></div>${section.sub && renderTemplate`<p class="vis-sub typewriter">${section.sub}</p>`}` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/VisionSection.astro", void 0);
//#endregion
//#region src/components/sections/IntegraSection.astro
createAstro("https://astro.build");
var $$IntegraSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$IntegraSection;
	const { section = {} } = Astro.props;
	const words = section.words ?? [];
	const brandParts = (section.brand ?? "").split(/\s+/).filter(Boolean);
	const fad = brandParts[0] ?? "";
	const latam = brandParts.slice(1).join("");
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, { "id": "integra" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="eyeimg parallax-soft"></div><div class="ishapes" id="ishapes"></div><div class="itrack"><h2 class="ih"${addAttribute(`${section.prefix ?? ""} ${section.brand ?? ""} ${section.verb ?? ""} ${words.join(", ")}`.trim(), "aria-label")}><span class="ih-line ih-brand">${section.prefix && renderTemplate`<span class="ih-en">${section.prefix} </span>`}${fad && renderTemplate`<span class="ih-fad">${fad}</span>`}${latam && renderTemplate`<span class="ih-latam">${latam}</span>`}</span>${section.verb && renderTemplate`<span class="ih-line ih-serif">${section.verb}</span>`}<span class="ih-line ih-words" aria-hidden="true"><span class="iword-slot"><span class="iword-track">${words.map((w) => renderTemplate`<span class="iword-item">${w}</span>`)}</span></span></span></h2></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/IntegraSection.astro", void 0);
//#endregion
//#region src/components/sections/NosotrosSection.astro
createAstro("https://astro.build");
var $$NosotrosSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NosotrosSection;
	const { section = {} } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "nosotros",
		"class": "scene",
		"transition": "iris",
		"bgIntensity": 2
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "style": "margin-bottom:24px" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}${section.title && renderTemplate`<h2 class="nh fx-words">${section.title}</h2>`}</div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/NosotrosSection.astro", void 0);
//#endregion
//#region src/components/sections/IndustriasSection.astro
createAstro("https://astro.build");
var $$IndustriasSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$IndustriasSection;
	const { section = {} } = Astro.props;
	const words = section.words ?? [];
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, { "id": "industrias" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="ind-track"${addAttribute(JSON.stringify(words), "data-words")} aria-live="polite"><div class="indword is-active" id="indWordA">${words[0] ?? ""}</div><div class="indword" id="indWordB" aria-hidden="true">${words[1] ?? ""}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/IndustriasSection.astro", void 0);
//#endregion
//#region src/components/sections/OperamosSection.astro
createAstro("https://astro.build");
var $$OperamosSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OperamosSection;
	const { section = {} } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "operamos",
		"class": "scene",
		"transition": "curtain",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="content wrap">${section.text && renderTemplate`<p class="ops-text fx-words">${section.text}</p>`}</div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/OperamosSection.astro", void 0);
//#endregion
//#region src/components/ui/Icon.astro
createAstro("https://astro.build");
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { icon, width = 28, height = width, class: className = "" } = Astro.props;
	return renderTemplate`${renderComponent($$result, "iconify-icon", "iconify-icon", {
		"icon": icon,
		"width": String(width),
		"height": String(height),
		"class:list": ["ico", className],
		"aria-hidden": "true"
	})}`;
}, "C:/wamp64/www/credencialesFusion/src/components/ui/Icon.astro", void 0);
//#endregion
//#region src/components/sections/EnfoqueSection.astro
createAstro("https://astro.build");
var $$EnfoqueSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EnfoqueSection;
	const { section = {}, cards = [] } = Astro.props;
	const lines = section.lines ?? [];
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "enfoque",
		"class": "scene",
		"transition": "slices",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "style": "margin-bottom:18px" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}<h2 class="sech fx-words">${lines.map((line, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${i > 0 && renderTemplate`<br>`}${line}` })}`)}</h2><div class="ecards">${cards.map((card) => renderTemplate`<div class="ecard rv"><div class="ecard-head"><div class="cic">${renderComponent($$result, "Icon", $$Icon, {
		"icon": card.icon,
		"width": 28
	})}</div><h3>${card.title.map((line, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${i > 0 && renderTemplate`<br>`}${line}` })}`)}</h3></div><p>${card.text}</p></div>`)}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/EnfoqueSection.astro", void 0);
//#endregion
//#region src/components/sections/ServCardsSection.astro
createAstro("https://astro.build");
var $$ServCardsSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ServCardsSection;
	const { section = {}, services = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "servcards",
		"class": "scene",
		"transition": "deep",
		"bgIntensity": 2
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap sv-wrap">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "class": "sv-eyebrow" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}<div class="sv-rail-wrap"><div class="sv-rail" id="svStage" role="list" data-lenis-prevent>${services.map((service) => renderTemplate`<article class="svcard" role="listitem"><button type="button" class="sv-media-btn" data-video=""${addAttribute(`Ver video: ${service.t}`, "aria-label")}><div class="sv-card-inner"><span class="sv-num">${service.n}</span><h2 class="sv-headline">${service.t}</h2><p class="sv-lead">${service.d}</p><ul class="sv-tags">${service.tags.map((tag) => renderTemplate`<li>${tag}</li>`)}</ul></div></button></article>`)}</div><nav class="sv-dots" id="svDots" aria-label="Navegación de servicios">${services.map((service, i) => renderTemplate`<button type="button"${addAttribute(`sv-dot${i === 0 ? " is-on" : ""}`, "class")}${addAttribute(i, "data-idx")}${addAttribute(`Servicio ${service.n}`, "aria-label")}${addAttribute(i === 0 ? "true" : "false", "aria-current")}></button>`)}</nav><p class="sv-scroll-hint" aria-hidden="true">Desliza horizontalmente</p></div></div>` })}<div id="sv-video-modal" aria-hidden="true"><div class="sv-modal-dialog" role="dialog" aria-modal="true" aria-label="Video de servicio"><button type="button" class="sv-modal-close" aria-label="Cerrar">&times;</button><video id="sv-modal-video" controls playsinline preload="metadata"></video></div></div>`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/ServCardsSection.astro", void 0);
//#endregion
//#region src/components/sections/GeneramosSection.astro
createAstro("https://astro.build");
var $$GeneramosSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GeneramosSection;
	const { section = {}, cards = [] } = Astro.props;
	const lines = section.lines ?? [];
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "generamos",
		"class": "scene",
		"transition": "flip",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "style": "margin-bottom:18px" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}<h2 class="sech fx-words">${lines.map((line, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${i > 0 && renderTemplate`<br>`}${line}` })}`)}</h2><div class="gcards">${cards.map((card) => renderTemplate`<div class="gcard rv"><div class="top gcard-head"><div class="gcard-title-row"><div class="gn">${card.n}</div><h3>${card.title}</h3></div><div class="gi">${renderComponent($$result, "Icon", $$Icon, {
		"icon": card.icon,
		"width": 28
	})}</div></div><div class="dv"></div><p>${card.text}</p></div>`)}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/GeneramosSection.astro", void 0);
//#endregion
//#region src/components/sections/ResultadosSection.astro
createAstro("https://astro.build");
var $$ResultadosSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ResultadosSection;
	const { section = {}, stats = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "resultados",
		"class": "scene",
		"transition": "iris",
		"bgIntensity": 4
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap" style="text-align:center">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "style": "margin-bottom:16px" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}${section.title && renderTemplate`<h2 class="sech fx-words" style="text-align:center">${section.title}</h2>`}<div class="rcards">${stats.map((stat) => renderTemplate`<div class="rcard rv"><div class="ric">${renderComponent($$result, "Icon", $$Icon, {
		"icon": stat.icon,
		"width": 28
	})}</div><div class="big counter"${addAttribute(stat.count, "data-count")}${addAttribute(stat.prefix, "data-prefix")}${addAttribute(stat.suffix, "data-suffix")}>${stat.prefix}0${stat.suffix}</div><div class="dv"></div><div class="lbl">${stat.label}</div></div>`)}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/ResultadosSection.astro", void 0);
//#endregion
//#region src/components/sections/ProcesoSection.astro
createAstro("https://astro.build");
var $$ProcesoSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProcesoSection;
	const { section = {}, steps = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "proceso",
		"class": "scene",
		"transition": "deep",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap">${section.eyebrow && renderTemplate`${renderComponent($$result, "Eyebrow", $$Eyebrow, { "style": "margin-bottom:18px" }, { "default": ($$result) => renderTemplate`${section.eyebrow}` })}`}${section.title && renderTemplate`<h2 class="sech fx-words">${section.title}</h2>`}<div class="pcards">${steps.map((step) => renderTemplate`<div class="pcard rv"><div class="top pcard-head"><div class="pcard-title-row"><div class="pic">${renderComponent($$result, "Icon", $$Icon, {
		"icon": step.icon,
		"width": 28
	})}</div><h3>${step.title}</h3></div></div><div class="dv"></div><p>${step.text}</p></div>`)}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/ProcesoSection.astro", void 0);
//#endregion
//#region src/components/sections/DesignThinkingSection.astro
createAstro("https://astro.build");
var $$DesignThinkingSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DesignThinkingSection;
	const { section = {}, steps = [] } = Astro.props;
	const title = section.title ?? "";
	const titleParts = title.split(" ");
	const titleLead = titleParts.slice(0, -1).join(" ");
	const titleTail = titleParts.at(-1) ?? "";
	const teamLines = (section.team ?? "").split("\n").filter((line) => line.length > 0);
	const flow = [
		{
			label: "START",
			px: 68
		},
		{
			label: "BRIEF",
			px: 80
		},
		{
			label: "DESIGN THINKING",
			px: 168,
			stack: true
		},
		{
			label: "Research",
			px: 100
		},
		{
			label: "Ideación",
			px: 100
		},
		{
			label: "Presentación",
			px: 100
		},
		{
			label: "DESIGN SPRINTS",
			px: 168
		},
		{
			label: "Ejecución",
			px: 100
		},
		{
			label: "FINISH",
			px: 68
		}
	];
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "designthinking",
		"class": "scene",
		"transition": "flip",
		"bgIntensity": 2
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap dtf-wrap">${title && renderTemplate`<h2 class="dt-title">${titleLead}${titleLead ? " " : ""}<span class="dtk">${titleTail}</span></h2>`}<div class="dt-bar"></div>${teamLines.length > 0 && renderTemplate`<div class="dt-team">${teamLines.map((line, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${i > 0 && renderTemplate`<br>`}${i === 0 ? line : renderTemplate`<b>${line}</b>`}` })}`)}</div>`}<div class="dtf" id="dtFlow">${flow.map((node) => renderTemplate`<div${addAttribute(["dtf-node", node.px >= 140 && "dtf-node--lg"], "class:list")}${addAttribute(`width:${node.px}px;height:${node.px}px`, "style")}>${unescapeHTML(node.stack ? node.label.replace(" ", "<br>") : node.label)}</div>`)}</div><div class="dt-steps">${steps.map((text, index) => renderTemplate`<div class="dt-step"><div class="lbl">STEP #${index + 1}</div><p>${text}</p></div>`)}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/DesignThinkingSection.astro", void 0);
//#endregion
//#region src/components/sections/PartnersSection.astro
createAstro("https://astro.build");
var $$PartnersSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PartnersSection;
	const { section = {}, items = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "partners",
		"class": "scene",
		"transition": "slices",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap"><div class="pt-grid"><div class="pt-copy">${section.text && renderTemplate`<p class="pt-text fx-words">${section.text}</p>`}</div><div class="pt-items">${items.map((item) => renderTemplate`<div class="pt-item"><div class="pic">${renderComponent($$result, "Icon", $$Icon, {
		"icon": item.icon,
		"width": 26,
		"height": 26
	})}</div><div class="body"><h3>${item.title} <span>${item.span}</span></h3><p>${item.text}</p></div></div>`)}</div></div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/PartnersSection.astro", void 0);
//#endregion
//#region src/components/sections/SincronizacionSection.astro
createAstro("https://astro.build");
var $$SincronizacionSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SincronizacionSection;
	const { section = {}, tools = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "sincronizacion",
		"class": "scene",
		"transition": "curtain",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap"><div class="sy-grid"><div>${section.title && renderTemplate`<h2 class="sy-title fx-words">${section.title}</h2>`}<div class="sy-bar"></div>${section.text && renderTemplate`<p class="sy-text">${section.text}</p>`}<div class="sy-tools">${tools.map((tool) => renderTemplate`<div class="sy-tool"><div class="pic">${renderComponent($$result, "Icon", $$Icon, {
		"icon": tool.icon,
		"width": 24,
		"height": 24
	})}</div><div class="sy-tool-body"><h4>${tool.title}</h4><p>${tool.text}</p></div></div>`)}</div></div><div class="dash dash-shot rv"><img src="/images/fusion-digital-workspace-dash.png" alt="Fusion Digital Workspace — panel de cliente con métricas Meta Ads y Google Ads" width="2048" height="960" loading="eager" decoding="async"></div></div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/SincronizacionSection.astro", void 0);
//#endregion
//#region src/components/sections/GestionSection.astro
createAstro("https://astro.build");
var $$GestionSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GestionSection;
	const { section = {} } = Astro.props;
	const pills = section.pills ?? [];
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "gestion",
		"class": "scene",
		"transition": "iris",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap"><div class="ge-grid"><div class="ge-mocks"><figure class="gm gm-shot rv"><img src="/images/gestion-meta-vv.png" alt="Dashboard Meta Ads · V&amp;V — leads, CPL e inversión" width="2048" height="1030" loading="eager" decoding="async"></figure><figure class="gm gm-shot rv"><img src="/images/gestion-google-vv.png" alt="Resumen del mes Google Ads · Pitch V&amp;V" width="2048" height="970" loading="eager" decoding="async"></figure></div><div class="ge-copy">${section.title && renderTemplate`<h2 class="ge-title fx-words">${section.title}</h2>`}<div class="ge-bar"></div>${section.text && renderTemplate`<p class="ge-text">${section.text}</p>`}<div class="ge-pills">${pills.map((pill) => renderTemplate`<div class="ge-pill rv">${pill}</div>`)}</div></div></div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/GestionSection.astro", void 0);
//#endregion
//#region src/components/sections/EcosistemaSection.astro
createAstro("https://astro.build");
var $$EcosistemaSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EcosistemaSection;
	const { section = {}, list = [], tools = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "ecosistema",
		"class": "scene",
		"transition": "warp",
		"bgIntensity": 2
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap">${section.title && renderTemplate`<h2 class="sech fx-words">${section.title}</h2>`}${section.kick && renderTemplate`<p class="kick">${section.kick}</p>`}<div class="eco-caps">${list.map((item) => renderTemplate`<article class="eco-cap rv"><span class="eco-cap-n">${item.n}</span><h3>${item.title}</h3><p>${item.text}</p></article>`)}</div><div class="tools-rail" id="tools-rail" aria-label="Herramientas del stack"><button type="button" class="tools-nav tools-nav--prev" id="tools-prev" aria-label="Anterior"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M15.4 7.4 10.8 12l4.6 4.6L14 18l-6-6 6-6z"></path></svg></button><div class="tools-viewport" id="tools-viewport"><div class="tools" id="tools">${tools.map((tool) => renderTemplate`<div class="tool"><div class="tile"><img${addAttribute(tool.icon, "src")}${addAttribute(tool.name, "alt")} width="40" height="40" decoding="async"></div><span>${tool.name}</span></div>`)}</div></div><button type="button" class="tools-nav tools-nav--next" id="tools-next" aria-label="Siguiente"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M8.6 7.4 13.2 12l-4.6 4.6L10 18l6-6-6-6z"></path></svg></button></div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/EcosistemaSection.astro", void 0);
//#endregion
//#region src/components/sections/MarcasSection.astro
createAstro("https://astro.build");
var $$MarcasSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MarcasSection;
	const { section = {}, brands = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "marcas",
		"class": "scene",
		"transition": "curtain",
		"bgIntensity": 3
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="wrap mk-head">${section.title && renderTemplate`<h2 class="mk-title">${section.title}</h2>`}</div><div class="mk-orbit-stage"><div class="mk-orbit" id="mkOrbit">${brands.map((brand) => renderTemplate`<div class="mk-card"><img${addAttribute(brand, "src")} alt=""></div>`)}</div></div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/MarcasSection.astro", void 0);
//#endregion
//#region src/components/sections/FinalCoverSection.astro
createAstro("https://astro.build");
var $$FinalCoverSection = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FinalCoverSection;
	const { url = "", brand = "" } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Panel", $$Panel, {
		"id": "finalcover",
		"transition": "arrival",
		"bgIntensity": 2
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="meteors" id="meteors"></div><div class="spotlights" aria-hidden="true"><div class="foco f1"></div><div class="foco f2"></div><div class="foco f3"></div><div class="beam b1"></div><div class="beam b2"></div><div class="beam b3"></div><div class="beam b4"></div><div class="beam b5"></div><div class="beam b6"></div><div class="beam b7"></div><div class="beam b8"></div><div class="beam b9"></div><div class="beam b10"></div><div class="beam b11"></div><div class="beam b12"></div><div class="beam-flare"></div></div><div class="fc-ct"><div class="fc-logo"><img class="logo-img fc-logo-gif" src="/images/logos/fadlatam_logo_full_1.webp"${addAttribute(brand, "alt")} width="1514" height="494" decoding="async"></div></div><div class="fc-url" id="contacto">${url}</div>` })}`;
}, "C:/wamp64/www/credencialesFusion/src/components/sections/FinalCoverSection.astro", void 0);
//#endregion
//#region src/components/Stage.astro
createAstro("https://astro.build");
var $$Stage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Stage;
	const { cred } = Astro.props;
	const s = cred.sections;
	return renderTemplate`${maybeRenderHead($$result)}<div id="stage"><div class="stage-ring" aria-hidden="true"></div>${renderComponent($$result, "VisionSection", $$VisionSection, { "section": s.vision })}${renderComponent($$result, "IntegraSection", $$IntegraSection, { "section": s.integra })}${renderComponent($$result, "NosotrosSection", $$NosotrosSection, { "section": s.nosotros })}${renderComponent($$result, "IndustriasSection", $$IndustriasSection, { "section": s.industrias })}${renderComponent($$result, "OperamosSection", $$OperamosSection, { "section": s.operamos })}${renderComponent($$result, "EnfoqueSection", $$EnfoqueSection, {
		"section": s.enfoque,
		"cards": cred.enfoqueCards
	})}${renderComponent($$result, "ServCardsSection", $$ServCardsSection, {
		"section": s.servicios,
		"services": cred.services
	})}${renderComponent($$result, "GeneramosSection", $$GeneramosSection, {
		"section": s.generamos,
		"cards": cred.generamosCards
	})}${renderComponent($$result, "ResultadosSection", $$ResultadosSection, {
		"section": s.resultados,
		"stats": cred.resultadosStats
	})}${renderComponent($$result, "ProcesoSection", $$ProcesoSection, {
		"section": s.proceso,
		"steps": cred.procesoSteps
	})}${renderComponent($$result, "DesignThinkingSection", $$DesignThinkingSection, {
		"section": s.design,
		"steps": cred.designSteps
	})}${renderComponent($$result, "PartnersSection", $$PartnersSection, {
		"section": s.partners,
		"items": cred.partnersItems
	})}${renderComponent($$result, "SincronizacionSection", $$SincronizacionSection, {
		"section": s.sync,
		"tools": cred.syncTools
	})}${renderComponent($$result, "GestionSection", $$GestionSection, { "section": s.gestion })}${renderComponent($$result, "EcosistemaSection", $$EcosistemaSection, {
		"section": s.ecosistema,
		"list": cred.ecoList,
		"tools": cred.tools
	})}${renderComponent($$result, "MarcasSection", $$MarcasSection, {
		"section": s.marcas,
		"brands": cred.brands
	})}${renderComponent($$result, "FinalCoverSection", $$FinalCoverSection, {
		"url": cred.siteMeta.url,
		"brand": cred.siteMeta.brand
	})}</div>`;
}, "C:/wamp64/www/credencialesFusion/src/components/Stage.astro", void 0);
//#endregion
//#region src/components/ExperienceClient.astro
var $$ExperienceClient = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderScript($$result, "C:/wamp64/www/credencialesFusion/src/components/ExperienceClient.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/wamp64/www/credencialesFusion/src/components/ExperienceClient.astro", void 0);
//#endregion
//#region src/data/credencial.ts
function asRecord(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	return value;
}
function asString(value) {
	return typeof value === "string" ? value : "";
}
function asStringList(value) {
	if (!Array.isArray(value)) return [];
	return value.filter((item) => typeof item === "string");
}
function asNumber(value) {
	return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
/**
* https:// se usa tal cual.
* Una ruta que empieza por / se sirve desde este sitio (public/).
* fadlatam.com responde 404 a estos archivos; en producción el host es credenciales.fadlatam.com.
*/
function credencialAssetUrl(url) {
	if (!url) return "";
	if (/^https?:\/\//i.test(url)) return url;
	if (url.startsWith("/")) return url;
	return url;
}
function asSection(value) {
	const row = asRecord(value);
	const section = {};
	if (typeof row.eyebrow === "string") section.eyebrow = row.eyebrow;
	if (Array.isArray(row.lines)) section.lines = asStringList(row.lines);
	if (typeof row.title === "string") section.title = row.title;
	if (typeof row.sub === "string") section.sub = row.sub;
	if (typeof row.text === "string") section.text = row.text;
	if (Array.isArray(row.words)) section.words = asStringList(row.words);
	if (Array.isArray(row.pills)) section.pills = asStringList(row.pills);
	if (typeof row.kicker === "string") section.kicker = row.kicker;
	if (typeof row.kick === "string") section.kick = row.kick;
	if (typeof row.prefix === "string") section.prefix = row.prefix;
	if (typeof row.brand === "string") section.brand = row.brand;
	if (typeof row.verb === "string") section.verb = row.verb;
	if (typeof row.team === "string") section.team = row.team;
	return section;
}
/** Normaliza el JSON de la API. No inventa textos: lo que falte queda vacío. */
function normalizeCredencial(body) {
	const raw = asRecord(body);
	if (!Object.keys(raw).length) return null;
	const meta = asRecord(raw.siteMeta);
	const sectionsRaw = asRecord(raw.sections);
	const sections = {};
	for (const key of Object.keys(sectionsRaw)) sections[key] = asSection(sectionsRaw[key]);
	return {
		version: asNumber(raw.version),
		siteMeta: {
			title: asString(meta.title),
			description: asString(meta.description),
			brand: asString(meta.brand),
			cities: asString(meta.cities),
			url: asString(meta.url)
		},
		sections,
		introPainCards: asStringList(raw.introPainCards),
		services: Array.isArray(raw.services) ? raw.services.map((item) => {
			const row = asRecord(item);
			return {
				n: asString(row.n),
				t: asString(row.t),
				d: asString(row.d),
				tags: asStringList(row.tags)
			};
		}) : [],
		enfoqueCards: Array.isArray(raw.enfoqueCards) ? raw.enfoqueCards.map((item) => {
			const row = asRecord(item);
			return {
				icon: asString(row.icon),
				title: asStringList(row.title),
				text: asString(row.text)
			};
		}) : [],
		generamosCards: Array.isArray(raw.generamosCards) ? raw.generamosCards.map((item) => {
			const row = asRecord(item);
			return {
				n: asString(row.n),
				icon: asString(row.icon),
				title: asString(row.title),
				text: asString(row.text)
			};
		}) : [],
		resultadosStats: Array.isArray(raw.resultadosStats) ? raw.resultadosStats.map((item) => {
			const row = asRecord(item);
			return {
				icon: asString(row.icon),
				count: asNumber(row.count),
				prefix: asString(row.prefix),
				suffix: asString(row.suffix),
				label: asString(row.label)
			};
		}) : [],
		casos: Array.isArray(raw.casos) ? raw.casos.map((item) => {
			const row = asRecord(item);
			return {
				name: asString(row.name),
				meta: asString(row.meta)
			};
		}) : [],
		procesoSteps: Array.isArray(raw.procesoSteps) ? raw.procesoSteps.map((item) => {
			const row = asRecord(item);
			return {
				n: asString(row.n),
				icon: asString(row.icon),
				title: asString(row.title),
				text: asString(row.text)
			};
		}) : [],
		designSteps: asStringList(raw.designSteps),
		partnersItems: Array.isArray(raw.partnersItems) ? raw.partnersItems.map((item) => {
			const row = asRecord(item);
			return {
				icon: asString(row.icon),
				title: asString(row.title),
				span: asString(row.span),
				text: asString(row.text)
			};
		}) : [],
		syncTools: Array.isArray(raw.syncTools) ? raw.syncTools.map((item) => {
			const row = asRecord(item);
			return {
				icon: asString(row.icon),
				title: asString(row.title),
				text: asString(row.text)
			};
		}) : [],
		ecoList: Array.isArray(raw.ecoList) ? raw.ecoList.map((item) => {
			const row = asRecord(item);
			return {
				n: asString(row.n),
				title: asString(row.title),
				text: asString(row.text)
			};
		}) : [],
		tools: Array.isArray(raw.tools) ? raw.tools.map((item) => {
			const row = asRecord(item);
			return {
				name: asString(row.name),
				icon: credencialAssetUrl(asString(row.icon))
			};
		}) : [],
		brands: asStringList(raw.brands).map(credencialAssetUrl)
	};
}
//#endregion
//#region src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const url = "https://fadlatam.com/api/credencial/v1/content.json";
	let cred = null;
	try {
		const response = await fetch(url, { cache: "no-store" });
		if (!response.ok) throw new Error("Credencial no disponible");
		cred = normalizeCredencial(await response.json());
		if (!cred) throw new Error("Credencial no disponible");
	} catch {
		cred = null;
	}
	Astro.response.headers.set("Cache-Control", cred ? "public, s-maxage=60, stale-while-revalidate=300" : "no-store");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": cred?.siteMeta.title ?? "",
		"description": cred?.siteMeta.description ?? ""
	}, { "default": ($$result) => renderTemplate`${cred ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "SiteChrome", $$SiteChrome, { "brand": cred.siteMeta.brand })}${maybeRenderHead($$result)}<div id="experience"${addAttribute(cred.version, "data-credencial-version")}>${renderComponent($$result, "Intro", $$Intro, {
		"cards": cred.introPainCards,
		"brand": cred.siteMeta.brand
	})}${renderComponent($$result, "Stage", $$Stage, { "cred": cred })}</div><div id="scroll-driver" aria-hidden="true"></div>${renderComponent($$result, "ExperienceClient", $$ExperienceClient, {})}` })}` : renderTemplate`<main class="cred-empty">Credencial no disponible</main>`}` })}`;
}, "C:/wamp64/www/credencialesFusion/src/pages/index.astro", void 0);
var $$file = "C:/wamp64/www/credencialesFusion/src/pages/index.astro";
//#endregion
//#region \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
//#endregion
export { page };
