import { normalizeCredencial } from '../../data/credencial.ts';

const API = 'https://fadlatam.com/api/credencial/v1/content.json';
const WAIT_MS = 2000;

function text(el, value) {
  if (el && value != null) el.textContent = value;
}

function lines(el, list) {
  if (!el || !Array.isArray(list)) return;
  el.replaceChildren();
  list.forEach((line, i) => {
    if (i > 0) el.append(document.createElement('br'));
    el.append(document.createTextNode(line));
  });
}

function tags(el, list) {
  if (!el) return;
  const items = Array.isArray(list) ? list.filter(Boolean) : [];
  el.replaceChildren();
  items.forEach((label) => {
    const li = document.createElement('li');
    li.textContent = label;
    el.append(li);
  });
  el.hidden = items.length === 0;
}

function icon(root, name) {
  const node = root?.querySelector('iconify-icon');
  if (node && name) node.setAttribute('icon', name);
}

function sync(parent, selector, items, fill) {
  if (!parent || !items?.length) return;
  const current = [...parent.querySelectorAll(`:scope > ${selector}`)];
  const seed = current[0];
  if (!seed) return;
  const next = items.map((item, i) => {
    const node = seed.cloneNode(true);
    fill(node, item, i);
    return node;
  });
  current.forEach((node) => node.remove());
  parent.append(...next);
}

function section(id) {
  return document.getElementById(id);
}

function applyCredencial(cred) {
  const root = document.getElementById('experience');
  if (root) root.dataset.credencialVersion = String(cred.version);
  if (cred.siteMeta.title) document.title = cred.siteMeta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && cred.siteMeta.description) desc.setAttribute('content', cred.siteMeta.description);

  const pain = document.querySelector('#intro .paincards');
  sync(pain, '.pcard2', cred.introPainCards, (node, item) => {
    const mark = node.querySelector('.o');
    node.replaceChildren(mark || document.createElement('span'));
    if (!mark) node.firstChild.className = 'o';
    node.append(document.createTextNode(item));
  });
  document.querySelectorAll('#intro .logo-img, #finalcover .logo-img').forEach((img) => {
    if (cred.siteMeta.brand) img.alt = cred.siteMeta.brand;
  });

  const s = cred.sections;
  const vision = section('vision');
  if (vision && s.vision) {
    text(vision.querySelector('.eyebrow2'), s.vision.eyebrow);
    const title = vision.querySelector('.vh');
    if (title && s.vision.lines?.length) {
      title.replaceChildren(...s.vision.lines.map((line, i) => {
        const span = document.createElement('span');
        const b = document.createElement('b');
        if (i === 1) b.className = 'it';
        b.textContent = line;
        span.append(b);
        return span;
      }));
    }
    text(vision.querySelector('.vis-sub'), s.vision.sub);
  }

  const integra = section('integra');
  if (integra && s.integra) {
    const words = s.integra.words ?? [];
    const parts = (s.integra.brand ?? '').split(/\s+/).filter(Boolean);
    text(integra.querySelector('.ih-en'), s.integra.prefix ? `${s.integra.prefix} ` : '');
    text(integra.querySelector('.ih-fad'), parts[0] ?? '');
    text(integra.querySelector('.ih-latam'), parts.slice(1).join(''));
    text(integra.querySelector('.ih-serif'), s.integra.verb);
    const heading = integra.querySelector('.ih');
    if (heading) {
      heading.setAttribute(
        'aria-label',
        `${s.integra.prefix ?? ''} ${s.integra.brand ?? ''} ${s.integra.verb ?? ''} ${words.join(', ')}`.trim(),
      );
    }
    sync(integra.querySelector('.iword-track'), '.iword-item', words, (node, word) => {
      node.textContent = word;
    });
  }

  const nosotros = section('nosotros');
  if (nosotros && s.nosotros) {
    text(nosotros.querySelector('.eyebrow2'), s.nosotros.eyebrow);
    text(nosotros.querySelector('.nh'), s.nosotros.title);
  }

  const industrias = section('industrias');
  if (industrias && s.industrias?.words) {
    const track = industrias.querySelector('[data-words]');
    if (track) track.dataset.words = JSON.stringify(s.industrias.words);
    text(industrias.querySelector('#indWordA'), s.industrias.words[0] ?? '');
    text(industrias.querySelector('#indWordB'), s.industrias.words[1] ?? '');
  }

  const operamos = section('operamos');
  if (operamos && s.operamos) text(operamos.querySelector('.ops-text'), s.operamos.text);

  const enfoque = section('enfoque');
  if (enfoque && s.enfoque) {
    text(enfoque.querySelector('.eyebrow2'), s.enfoque.eyebrow);
    lines(enfoque.querySelector('.sech'), s.enfoque.lines);
    sync(enfoque.querySelector('.ecards'), '.ecard', cred.enfoqueCards, (node, card) => {
      icon(node, card.icon);
      lines(node.querySelector('h3'), card.title);
      text(node.querySelector('p'), card.text);
    });
  }

  const servicios = section('servcards');
  if (servicios && s.servicios) {
    text(servicios.querySelector('.sv-eyebrow'), s.servicios.eyebrow);
    const samples = [
      { image: '/images/fondo_credenciales.webp' },
      { image: '/images/background_fad_latam.webp' },
      { image: '/images/fusion-digital-workspace-dash.png' },
      { image: '/images/gestion-meta-vv.png', video: '/video/FAD_LATAM_WordFlash_vf.mp4' },
    ];
    sync(servicios.querySelector('#svStage'), '.svcard', cred.services, (node, service, i) => {
      const sample = samples[i % samples.length];
      const photo = service.image || '';
      const isVid = /\.(mp4|webm|mov)(\?|$)/i.test(photo);
      const video = service.video || (isVid ? photo : '') || sample.video || '';
      const image = photo && !isVid ? photo : sample.image;
      const thumb = photo && !isVid ? photo : sample.image;
      node.dataset.image = image;
      node.dataset.video = video;
      node.dataset.lead = service.d || '';
      node.dataset.tags = JSON.stringify(Array.isArray(service.tags) ? service.tags : []);
      node.classList.toggle('is-on', i === 0);
      node.classList.add('has-image');
      text(node.querySelector('.sv-card-title'), service.t);
      const btn = node.querySelector('.sv-media-btn');
      if (btn) btn.setAttribute('aria-label', service.t);
      const img = node.querySelector('.sv-media-img');
      if (img) img.src = thumb;
    });
    const first = cred.services[0];
    if (first) {
      text(servicios.querySelector('[data-sv-title]'), first.t);
      text(servicios.querySelector('[data-sv-lead]'), first.d);
      tags(servicios.querySelector('[data-sv-tags]'), first.tags);
      const hero = servicios.querySelector('[data-sv-hero-a]');
      const clip = first.video || '';
      const heroVid = servicios.querySelector('[data-sv-hero-video]');
      if (heroVid) {
        if (clip) {
          heroVid.src = clip;
          heroVid.classList.add('is-on');
        } else {
          heroVid.classList.remove('is-on');
        }
      }
      if (hero && first.image) {
        hero.src = first.image;
        if (!clip) hero.classList.add('is-on');
      }
    }
  }

  const generamos = section('generamos');
  if (generamos && s.generamos) {
    text(generamos.querySelector('.eyebrow2'), s.generamos.eyebrow);
    lines(generamos.querySelector('.sech'), s.generamos.lines);
    sync(generamos.querySelector('.gcards'), '.gcard', cred.generamosCards, (node, card) => {
      text(node.querySelector('.gn'), card.n);
      text(node.querySelector('h3'), card.title);
      text(node.querySelector('p'), card.text);
      icon(node, card.icon);
    });
  }

  const resultados = section('resultados');
  if (resultados && s.resultados) {
    text(resultados.querySelector('.eyebrow2'), s.resultados.eyebrow);
    text(resultados.querySelector('.sech'), s.resultados.title);
    sync(resultados.querySelector('.rcards'), '.rcard', cred.resultadosStats, (node, stat) => {
      icon(node, stat.icon);
      const big = node.querySelector('.big');
      if (big) {
        big.dataset.count = String(stat.count);
        big.dataset.prefix = stat.prefix;
        big.dataset.suffix = stat.suffix;
        big.textContent = `${stat.prefix}0${stat.suffix}`;
      }
      text(node.querySelector('.lbl'), stat.label);
    });
  }

  const proceso = section('proceso');
  if (proceso && s.proceso) {
    text(proceso.querySelector('.eyebrow2'), s.proceso.eyebrow);
    text(proceso.querySelector('.sech'), s.proceso.title);
    sync(proceso.querySelector('.pcards'), '.pcard', cred.procesoSteps, (node, step) => {
      icon(node, step.icon);
      text(node.querySelector('h3'), step.title);
      text(node.querySelector('p'), step.text);
    });
  }

  const design = section('designthinking');
  if (design && s.design) {
    const title = s.design.title ?? '';
    const parts = title.split(' ');
    const lead = parts.slice(0, -1).join(' ');
    const tail = parts.at(-1) ?? '';
    const heading = design.querySelector('.dt-title');
    if (heading && title) {
      heading.replaceChildren(document.createTextNode(lead ? `${lead} ` : ''));
      const mark = document.createElement('span');
      mark.className = 'dtk';
      mark.textContent = tail;
      heading.append(mark);
    }
    const team = design.querySelector('.dt-team');
    if (team) {
      const teamLines = (s.design.team ?? '').split('\n').filter((line) => line.length > 0);
      team.replaceChildren();
      teamLines.forEach((line, i) => {
        if (i > 0) team.append(document.createElement('br'));
        if (i === 0) team.append(document.createTextNode(line));
        else {
          const b = document.createElement('b');
          b.textContent = line;
          team.append(b);
        }
      });
    }
    sync(design.querySelector('.dt-steps'), '.dt-step', cred.designSteps, (node, step, i) => {
      text(node.querySelector('.lbl'), `STEP #${i + 1}`);
      text(node.querySelector('p'), step);
    });
  }

  const partners = section('partners');
  if (partners && s.partners) {
    text(partners.querySelector('.pt-text'), s.partners.text);
    sync(partners.querySelector('.pt-items'), '.pt-item', cred.partnersItems, (node, item) => {
      icon(node, item.icon);
      const h3 = node.querySelector('h3');
      if (h3) {
        h3.replaceChildren(document.createTextNode(`${item.title} `));
        const span = document.createElement('span');
        span.textContent = item.span;
        h3.append(span);
      }
      text(node.querySelector('p'), item.text);
    });
  }

  const syncSection = section('sincronizacion');
  if (syncSection && s.sync) {
    text(syncSection.querySelector('.sy-title'), s.sync.title);
    text(syncSection.querySelector('.sy-text'), s.sync.text);
    sync(syncSection.querySelector('.sy-tools'), '.sy-tool', cred.syncTools, (node, tool) => {
      icon(node, tool.icon);
      text(node.querySelector('h4'), tool.title);
      text(node.querySelector('p'), tool.text);
    });
  }

  const gestion = section('gestion');
  if (gestion && s.gestion) {
    text(gestion.querySelector('.ge-title'), s.gestion.title);
    text(gestion.querySelector('.ge-text'), s.gestion.text);
    sync(gestion.querySelector('.ge-pills'), '.ge-pill', s.gestion.pills, (node, pill) => {
      node.textContent = pill;
    });
  }

  const eco = section('ecosistema');
  if (eco && s.ecosistema) {
    text(eco.querySelector('.sech'), s.ecosistema.title);
    text(eco.querySelector('.kick'), s.ecosistema.kick);
    sync(eco.querySelector('.eco-caps'), '.eco-cap', cred.ecoList, (node, item) => {
      text(node.querySelector('.eco-cap-n'), item.n);
      text(node.querySelector('h3'), item.title);
      text(node.querySelector('p'), item.text);
    });
    sync(eco.querySelector('#tools'), '.tool', cred.tools, (node, tool) => {
      const img = node.querySelector('img');
      if (img) {
        img.src = tool.icon;
        img.alt = tool.name;
      }
      text(node.querySelector('span'), tool.name);
    });
  }

  const marcas = section('marcas');
  if (marcas && s.marcas) {
    text(marcas.querySelector('.mk-title'), s.marcas.title);
    sync(marcas.querySelector('#mkOrbit'), '.mk-card', cred.brands, (node, src) => {
      const img = node.querySelector('img');
      if (img) img.src = src;
    });
  }

  text(document.querySelector('#finalcover .fc-url'), cred.siteMeta.url);
}

async function refreshCredencial(signal) {
  const response = await fetch(API, { signal });
  if (!response.ok) return null;
  return normalizeCredencial(await response.json());
}

export async function bootExperience() {
  const ctrl = new AbortController();
  let closed = false;
  const gate = refreshCredencial(ctrl.signal)
    .then((cred) => {
      if (!closed && cred) applyCredencial(cred);
    })
    .catch(() => {});
  const timer = new Promise((resolve) => {
    setTimeout(() => {
      closed = true;
      ctrl.abort();
      resolve();
    }, WAIT_MS);
  });
  await Promise.race([gate, timer]);
  await import('./main.js');
}
