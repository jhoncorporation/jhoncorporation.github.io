'use strict';

// ========== 01 — CONFIGURATION ET OUTILS : fonctions communes ========== //
const cfg = window.JCORP || {}, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [
    ...r.querySelectorAll(s)
];
const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls)
        n.className = cls;
    if (text)
        n.textContent = text;
    return n;
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// ========== 02 — MENU MOBILE : ouverture et fermeture ========== //
const drawer = $('.drawer'), menu = $('.mobile');
menu.onclick = () => {
    drawer.showModal();
    menu.setAttribute('aria-expanded', 'true');
};
$('.close', drawer).onclick = () => drawer.close();
drawer.addEventListener('close', () => menu.setAttribute('aria-expanded', 'false'));

// ========== 03 — LECTEUR IMMERSIF : vidéos et photos ========== //
const modal = $('.media-dialog'), content = $('.modal-content'), controls = $('.modal-controls');
function show(title, description = '', url = '', type = 'video') {
    $('.modal-head h3').textContent = title;
    content.replaceChildren();
    controls.hidden = true;
    if (url) {
        let node;
        if (type === 'photo') {
            node = el('img');
            node.src = url;
            node.alt = title;
        }
        else if (/(?:youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/)/.test(url)) {
            node = el('iframe');
            node.src = url;
            node.title = title;
            node.allowFullscreen = true;
        }
        else {
            node = el('video');
            node.src = url;
            node.setAttribute('aria-label', title);
            node.controls = true;
            node.playsInline = true;
        }
        content.append(node);
    }
    else
        content.append(el('div', 'placeholder', 'Média ou information à intégrer.'));
    if (description)
        content.append(el('p', '', description));
    if (!modal.open)
        modal.showModal();
}
$('.close', modal).onclick = () => modal.close();
modal.addEventListener('close', () => content.replaceChildren());
for (const d of [
    drawer, modal
])
    d.addEventListener('click', e => {
        if (e.target === d)
            d.close();
    });

// ========== 04 — AFFICHAGE DES IMAGES : fonction commune ========== //
// Dimensions des images existantes : limiter les décalages de mise en page.
const seoImageSizes = {
    "assets/media/showreelPoster.png": [
        3840,
        2160
    ],
    "assets/media/ep sans.png": [
        1920,
        1080
    ],
    "assets/media/ep-sans.webp": [
        1200,
        675
    ],
    "assets/media/pub-01.png": [
        1920,
        1080
    ],
    "assets/media/riffle-banner.jpg": [
        1920,
        1080
    ],
    "assets/media/riffle-logo.png": [
        1181,
        1181
    ],
    "assets/media/backstage.jpg": [
        1600,
        1200
    ],
    "assets/media/service-photo.jpg": [
        1280,
        720
    ],
    "assets/media/riffle-banner.webp": [
        1920,
        1080
    ],
    "assets/media/showreelPoster.webp": [
        1200,
        675
    ],
    "assets/media/riffle-poster.webp": [
        1200,
        1697
    ],
    "assets/media/logo - jcorp color.png": [
        1181,
        1181
    ],
    "assets/media/clip-01.JPG": [
        1333,
        745
    ],
    "assets/media/riffle-poster.jpg": [
        2480,
        3508
    ],
    "assets/media/event-01.JPG": [
        1326,
        741
    ],
    "assets/media/pub-01.webp": [
        1200,
        675
    ],
    "assets/media/logo-jcorp.webp": [
        1181,
        1181
    ],
    "assets/media/jhon.JPG": [
        2160,
        2880
    ]
};
// ========== MINIATURES ADAPTATIVES DU PORTFOLIO ========== //
// Les originaux restent dans config.js et servent de solution de repli.
// Pour un nouveau projet, ajouter ici les variantes WebP 400 et 800 px si disponibles.
const portfolioSrcsets = {
    "assets/media/showreelPoster.webp": "assets/media/portfolio/showreelPoster-400.webp 400w, assets/media/portfolio/showreelPoster-800.webp 800w",
    "assets/media/ep-sans.webp": "assets/media/portfolio/ep-sans-400.webp 400w, assets/media/portfolio/ep-sans-800.webp 800w",
    "assets/media/clip-01.JPG": "assets/media/portfolio/clip-01-400.webp 400w, assets/media/portfolio/clip-01-800.webp 800w",
    "assets/media/event-01.JPG": "assets/media/portfolio/event-01-400.webp 400w, assets/media/portfolio/event-01-800.webp 800w",
    "assets/media/pub-01.webp": "assets/media/portfolio/pub-01-400.webp 400w, assets/media/portfolio/pub-01-800.webp 800w",
    "assets/media/riffle-banner.webp": "assets/media/portfolio/riffle-banner-400.webp 400w, assets/media/portfolio/riffle-banner-800.webp 800w",
    "assets/media/logo-jcorp.webp": "assets/media/portfolio/logo-jcorp-200.webp 200w, assets/media/portfolio/logo-jcorp-400.webp 400w"
};
// Largeur réelle approximative des cartes : 1 colonne <= 380 px,
// 2 colonnes <= 700 px, puis 3 colonnes. Le navigateur tient compte du DPR.
const portfolioSizes = '(max-width: 380px) 90vw, (max-width: 700px) 43vw, 28vw';
function adaptivePortfolioImage(img, url, sizes) {
    if (!portfolioSrcsets[url]) return;
    img.sizes = sizes;
    img.srcset = portfolioSrcsets[url];
    // En cas de variante absente, revenir au fichier original sans boucle.
    img.addEventListener('error', () => {
        img.removeAttribute('srcset');
        img.removeAttribute('sizes');
        img.src = url;
        img.hidden = false;
        img.dataset.variantFallback = 'true';
    }, { once: true });
}

// Affiche une image et conserve le texte de remplacement si le fichier manque.
// priority = true uniquement pour les visuels visibles en haut de page.
function putImage(node, url, alt, priority = false, adaptive = false) {
    if (!node || !url)
        return;
    const img = el('img');
    img.alt = alt;
    img.loading = priority ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (priority) img.fetchPriority = 'high';
    if (seoImageSizes[url]) {
        [img.width, img.height] = seoImageSizes[url];
    }
    const label = $('span', node);
    if (adaptive) adaptivePortfolioImage(img, url, portfolioSizes);
    img.addEventListener('load', () => {
        if (label) label.hidden = true;
    });
    img.addEventListener('error', () => {
        if (img.dataset.variantFallback === 'true') {
            delete img.dataset.variantFallback;
            return;
        }
        img.hidden = true;
        if (label) label.hidden = false;
        console.warn('Image introuvable :', url);
    });
    node.append(img);
    img.src = url;
    return img;
}

// ========== 05 — LOGO OFFICIEL ET MÉDIAS RIFFLE ========== //
if (cfg.logo) {
    document.querySelectorAll('.brand, .loader, .footer-brand').forEach(b => {
        const img = el('img');
        // Variantes du logo uniquement sur le Portfolio ; autres pages inchangées.
        if ($('.filters')) {
            adaptivePortfolioImage(img, cfg.logo, b.classList.contains('loader') ? '(max-width: 700px) 175px, 100px' : '44px');
        }
        img.src = cfg.logo;
        img.alt = '';
        img.className = 'official-logo';
        b.prepend(img);
    });
}
$$('.riffle').forEach(n => {
    if (cfg.riffleBanner) {
        n.style.backgroundImage = 'linear-gradient(90deg,#080808 0%,#080808b5 36%,#08080815),url(' + JSON.stringify(cfg.riffleBanner) + ')';
        $('.media-label', n).hidden = true;
    }
});
putImage($('.poster'), cfg.rifflePoster, 'Affiche officielle de la série RIFFLE');
$$('[data-media]').forEach(b => b.onclick = () => {
    switch (b.dataset.media) {
        case 'showreel':
            show('Showreel J-Corporation', '', cfg.showreel || cfg.showreelBackground);
            break;
        case 'riffle-trailer':
            show('RIFFLE — Bande-annonce', '', cfg.riffleTrailer);
            break;
        case 'riffle-site':
            if (cfg.riffleSite)
                location.href = cfg.riffleSite;
            else
                show('RIFFLE', 'Le site officiel de la série est à venir.');
            break;
        case 'legal':
            show('Mentions légales / Confidentialité', 'Informations légales et politique de confidentialité à compléter avant publication.');
            break;
    }
});

// ========== 06 — PORTFOLIO : filtres, cartes et pagination ========== //
const colors = [
    '#75523c', '#4f4169', '#806039', '#63594f', '#6c2937', '#386357'
];
const filters = $('.filters');
if (filters) {
    const cats = [
        'Tous', 'Publicités', 'Clips', 'Événements', 'Photographies', 'Fiction', 'Prod'
    ], initial = Number(filters.dataset.portfolio), works = $('.works');
    let active = 'Tous', limit = initial, current = 0;
    // Le libellé Wedding personnalisé reste visible sur la carte, et le filtre
    // Événements permet également de retrouver ce projet.
    const list = () => (cfg.projects || []).filter(p =>
        active === 'Tous' ||
        p.category === active ||
        (active === 'Événements' && p.category === 'Now and Forever film - Wedding')
    );
    // Ouvre le projet sélectionné dans le lecteur, sans charger YouTube avant le clic.
    function open(i) {
        const p = list()[i];
        if (!p)
            return;
        current = i;
        show(p.title, [
            p.demo ? 'Exemple provisoire — ne représente pas un projet confirmé.' : '', p.description, p.client, p.year, p.services
        ].filter(Boolean).join(' · '), p.media || (p.title === 'RIFFLE' ? cfg.riffleTrailer : ''), p.type);
        controls.hidden = false;
        $('.prev').disabled = i === 0;
        $('.next').disabled = i === list().length - 1;
    }
    $('.prev').onclick = () => open(current - 1);
    $('.next').onclick = () => open(current + 1);
    modal.addEventListener('keydown', e => {
        if (controls.hidden)
            return;
        if (e.key === 'ArrowRight')
            open(current + 1);
        if (e.key === 'ArrowLeft')
            open(current - 1);
    });
    // Reconstruit les filtres et les cartes après chaque sélection.
    function render() {
        filters.replaceChildren();
        for (const cat of cats) {
            const b = el('button', cat === active ? 'active' : '', cat);
            b.setAttribute('aria-pressed', String(cat === active));
            b.onclick = () => {
                active = cat;
                limit = initial;
                render();
            };
            filters.append(b);
        }
        works.replaceChildren();
        list().slice(0, limit).forEach((p, i) => {
            const b = el('button', 'work'), f = el('div', 'frame'), t = el('div', 'thumb');
            t.style.background = 'radial-gradient(ellipse at 70% 30%,' + colors[i % colors.length] + ',#141414 80%)';
            putImage(t, p.thumbnail || (p.type === 'photo' ? p.media : ''), p.title, i === 0, true);
            t.append(el('span', 'play', p.type === 'photo' ? '+' : '▷'));
            f.append(t);
            const info = el('div', 'info');
            info.append(el('small', '', p.category), el('h2', '', p.title), el('p', '', p.demo ? 'Exemple provisoire' : p.media ? '' : 'Média à intégrer'));
            b.append(f, info);
            b.onclick = () => open(i);
            works.append(b);
        });
        $('.count').textContent = Math.min(limit, list().length) + ' réalisation(s) affichée(s) sur ' + list().length;
        $('.more').hidden = limit >= list().length || initial === 6;
    }
    $('.more').onclick = () => {
        limit += 9;
        render();
    };
    render();
}

// ========== 07 — PARTENAIRES : logos ========== //
const partners = $('#partners');
if (partners) {
    const entries = cfg.partners?.length ? cfg.partners : Array.from({
        length: 4
    }, () => ({
        name: 'Logo partenaire à intégrer'
    }));
    for (const p of entries) {
        const n = el('div', 'placeholder');
        n.append(el('span', '', p.name));
        putImage(n, p.image, p.name);
        partners.append(n);
    }
}

// ========== 08 — ÉQUIPE : portraits, noms et fonctions ========== //
const team = $('#team');
if (team) {
    for (const p of cfg.team || []) {
        const c = el('article', 'card'), n = el('div', 'placeholder portrait');
        n.append(el('span', '', 'Portrait à intégrer'));
        putImage(n, p.image, `Portrait de ${p.name} — ${p.role}`);
        c.append(n, el('h3', '', p.name), el('p', '', p.role));
        team.append(c);
    }
}
// Coulisses : clips MP4 directement lisibles dans la grille.

// ========== 09 — PRODUCTIONS ORIGINALES : catalogue ========== //
const originals = $('#originals');
if (originals) {
    for (const p of cfg.originals || []) {
        const card = el(p.link ? 'a' : 'article', 'card');
        if (p.link)
            card.href = p.link;
        const image = el('div', 'placeholder');
        image.append(el('span', '', p.title));
        putImage(image, p.image, p.title);
        card.append(image, el('h3', '', p.title), el('p', '', p.genre));
        originals.append(card);
    }
}

// ========== 10 — COULISSES : lecteurs MP4 ========== //
// Ne pas attribuer src avant que la vidéo approche de l'écran.
// preload=none évite de télécharger la vidéo entière avant sa lecture.
// Les contrôles et la lecture manuelle de la version actuelle restent inchangés.
const videoObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const video = entry.target;
            video.src = video.dataset.src;
            observer.unobserve(video);
        }
    }, { rootMargin: '250px 0px' })
    : null;
const stills = $('#stills');
if (stills) {
    for (const p of cfg.stills || []) {
        const card = el('article', 'behind-card');
        const frame = el('div', 'behind-frame');
        if (p.video) {
            const video = el('video');
            video.controls = true;
            video.playsInline = true;
            video.preload = 'none';
            video.setAttribute('aria-label', p.title);
            if (p.image)
                video.poster = p.image;
            video.addEventListener('error', () => {
                video.hidden = true;
                frame.append(el('span', 'behind-empty', 'Vidéo à intégrer'));
            });
            video.addEventListener('play', () => {
                stills.querySelectorAll('video').forEach(other => {
                    if (other !== video)
                        other.pause();
                });
            });
            video.dataset.src = p.video;
            frame.append(video);
            if (videoObserver) videoObserver.observe(video);
            else video.src = p.video;
        }
        else {
            frame.append(el('span', 'behind-empty', 'Vidéo à intégrer'));
        }
        card.append(frame, el('h3', '', p.title));
        stills.append(card);
    }
}

// ========== 11 — CONTACT : coordonnées, formulaire et envoi ========== //
const form = $('#contact-form');
if (form) {
    if (cfg.email)
        $('#email-info').textContent = cfg.email;
    if (cfg.youtube)
        $('#youtube-link').href = cfg.youtube;
    const type = form.elements.type;
    const requested = new URLSearchParams(location.search).get('type');
    if ([
        ...type.options
    ].some(o => o.value === requested))
        type.value = requested;
    $('#partner-btn').onclick = () => {
        type.value = 'Partenariat / Sponsoring';
        form.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth'
        });
        type.focus({
            preventScroll: true
        });
    };
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = $('#form-status');
        if (!cfg.formEndpoint) {
            status.textContent = 'Démonstration validée. Aucun message ni aucune donnée personnelle n’a été envoyé.';
            return;
        }
        const button = $('button[type=submit]', form);
        button.disabled = true;
        status.textContent = 'Envoi en cours…';
        try {
            const res = await fetch(cfg.formEndpoint, {
                method: 'POST', body: new FormData(form), headers: {
                    Accept: 'application/json'
                }
            });
            if (!res.ok)
                throw Error('Échec');
            status.textContent = 'Votre demande a été envoyée.';
            form.reset();
        }
        catch {
            status.textContent = 'Échec de l’envoi. Réessayez ou contactez-nous directement.';
        }
        finally {
            button.disabled = false;
        }
    });
    if (cfg.formEndpoint)
        $('#form-status').textContent = '';
}

// ========== 12 — ANIMATIONS : apparition, parallaxe et transitions ========== //
if (!reduced) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    }), {
        threshold: .08
    });
    $$('main section').forEach(n => {
        n.classList.add('reveal');
        observer.observe(n);
    });
    window.addEventListener('scroll', () => {
        $('.nav').classList.toggle('scrolled', scrollY > 20);
        const r = $('.riffle.full');
        if (r && r.getBoundingClientRect().bottom > 0)
            r.style.backgroundPosition = 'center ' + Math.min(scrollY * .18, 80) + 'px';
    }, {
        passive: true
    });
    $$('a[href]').forEach(a => a.addEventListener('click', e => {
        const h = a.getAttribute('href');
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || !/^[-\w]+\.html(?:[?#].*)?$/.test(h))
            return;
        e.preventDefault();
        document.body.classList.add('leaving');
        setTimeout(() => location.href = h, 350);
    }));
    window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
}
// Vidéo d’accueil : boucle silencieuse, arrêt pendant la lecture du showreel.

// ========== 13 — ACCUEIL : vidéo de fond et showreel ========== //
const bgVideo = $('.home-video');
if (bgVideo) {
    if (cfg.showreelPoster)
        $('.hero.home').style.backgroundImage = 'url(' + JSON.stringify(cfg.showreelPoster) + ')';
    if (cfg.showreelPoster) {
        $('.hero.home').style.backgroundSize = 'cover';
        $('.hero.home').style.backgroundPosition = 'center';
        bgVideo.poster = cfg.showreelPoster;
    }
    const source = cfg.showreelBackground;
    if (source && !reduced) {
        bgVideo.muted = true;
        bgVideo.defaultMuted = true;
        bgVideo.addEventListener('playing', () => {
            bgVideo.hidden = false;
        });
        bgVideo.addEventListener('error', () => {
            bgVideo.hidden = true;
        });
        bgVideo.src = source;
        bgVideo.play().catch(() => {
        });
        const showButton = $('[data-media="showreel"]');
        showButton.addEventListener('click', () => bgVideo.pause());
        modal.addEventListener('close', () => bgVideo.play().catch(() => {
        }));
    }
}
// Services : afficher un emplacement lisible si un média manque.

// ========== 14 — VISUELS DES SERVICES ET DE LA PAGE À PROPOS ========== //
for (const frame of $$('.service-media')) {
    const media = $('video, img', frame);
    if (!media)
        continue;
    const fallback = () => {
        media.hidden = true;
    };
    media.addEventListener('error', fallback);
    if (media.error || (media.tagName === 'IMG' && media.complete && !media.naturalWidth))
        fallback();
    if (media.tagName === 'VIDEO' && reduced) {
        media.autoplay = false;
        media.pause();
        media.controls = true;
    }
}
