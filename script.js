gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 預設站點資料（若 data/*.json 尚未建立或離線開檔時自動作為安全備援）
// ==========================================
const DEFAULT_SITE_DATA = {
    home: {
        heroImage: './hero-bridge.jpg',
        heroFocal: '50% 55%',
        heroScale: 1,
        featuredPhotos: [],
        act1: {
            image: './images/people/people (3).jpg',
            plateEn: 'FIG. 01 — UNHURRIED GAZE, 35MM',
            plateZh: '圖錄 01 — 不被催促的凝視，35MM',
            indexEn: '01 / NATURE & GAZE',
            indexZh: '01 / 自然與凝視',
            titleEn: 'Intimacy in\n<i>Slow Focus</i>',
            titleZh: '慢焦距裡的\n<i>靜謐溫度</i>',
            proseEn: 'Autofocus captures a face. Manual focus waits for a presence. No burst mode, no apologies—just an unhurried gaze between observer and subject.',
            proseZh: '自動對焦捕捉的是一張臉；手動對焦捕捉的是一個溫度\n不追求極致的速度，只有觀察者與被攝者之間不被催促的凝視',
            subEn: 'MANUAL LENS · HUMAN PRESENCE · EST. 2025',
            subZh: '手動鏡頭 · 人的溫度 · EST. 2025'
        },
        act2: {
            image: './images/place/place (2).JPG',
            plateEn: 'FIG. 02 — COASTAL THRESHOLD, DUSK',
            plateZh: '圖錄 02 — 暮色海岸邊界',
            indexEn: '02 / ARTIFICIAL & ORGANIC',
            indexZh: '02 / 人造與自然',
            titleEn: 'Where Steel\n<i>Meets Tide</i>',
            titleZh: '鋼鐵與潮汐\n<i>交會之處</i>',
            proseEn: 'Where crafted geometry dissolves into open sea, holding the fragile edge between the wild and the human.',
            proseZh: '當人造的幾何線條消融於開闊海面\n記錄自然與人性之間那道脆弱的邊界',
            subEn: 'TAIHAI ARCHIVE · LIGHT & WATER',
            subZh: '太海影像檔案館 · 光與海'
        }
    },
    galleries: {
        people: {
            cover: './images/people/people (3).jpg',
            coverFocal: '50% 35%',
            coverScale: 1,
            navEn: 'People',
            navZh: '人物',
            titleEn: 'People',
            titleZh: '人物與凝視',
            descEn: 'A curated collection of portraits where quiet light, manual focus, and unhurried presence come together.',
            descZh: '在手動對焦的微弱阻力裡，留住快門落下前那場安靜的對望與真實溫度。',
            useLegacyFolder: true,
            legacyCount: 30,
            photos: []
        },
        things: {
            cover: './images/things/things (3).JPG',
            coverFocal: '50% 50%',
            coverScale: 1,
            navEn: 'Things',
            navZh: '靜物',
            titleEn: 'Things',
            titleZh: '靜物與光影',
            descEn: 'Everyday objects held in fading light—examining texture, stillness, and silent geometry.',
            descZh: '凝視日常器物在微光中的肌理與輪廓，捕捉時間靜止的片刻。',
            useLegacyFolder: true,
            legacyCount: 30,
            photos: []
        },
        place: {
            cover: './images/place/place (2).JPG',
            coverFocal: '50% 50%',
            coverScale: 1,
            navEn: 'Place',
            navZh: '風景',
            titleEn: 'Place',
            titleZh: '風景與海界',
            descEn: 'Where crafted geometry dissolves into open sea, holding the fragile edge between the wild and the human.',
            descZh: '當人造幾何線條消融於開闊海面，記錄自然與人性之間的脆弱邊界。',
            useLegacyFolder: true,
            legacyCount: 30,
            photos: []
        }
    },
    moment: {
        headlineTopEn: 'THE MOMENT',
        headlineBottomEn: '<i>we</i> WAIT.',
        headlineTopZh: '我們等待的',
        headlineBottomZh: '<i>那一刻</i>',
        photos: [
            { image: './images/people/people (3).jpg', captionEn: 'PEOPLE · UNHURRIED GAZE', captionZh: '人物 · 不被催促的凝視' },
            { image: './images/place/place (2).JPG', captionEn: 'PLACE · STEEL & TIDE', captionZh: '風景 · 鋼鐵與海面' },
            { image: './images/things/things (3).JPG', captionEn: 'THINGS · STILLNESS & FORM', captionZh: '靜物 · 靜止與形體' },
            { image: './images/people/people (4).jpg', captionEn: 'PEOPLE · QUIET PRESENCE', captionZh: '人物 · 安靜的存在' },
            { image: './images/place/place (10).JPG', captionEn: 'PLACE · COASTAL HORIZON', captionZh: '風景 · 海岸地平線' },
            { image: './images/things/things (1).JPG', captionEn: 'THINGS · AFTERGLOW', captionZh: '靜物 · 餘暉微光' },
            { image: './images/people/people (1).jpg', captionEn: 'PEOPLE · SILENT DIALOGUE', captionZh: '人物 · 安靜對望' },
            { image: './images/place/place (1).JPG', captionEn: 'PLACE · DUSK DRIFT', captionZh: '風景 · 暮色微風' },
            { image: './images/things/things (2).JPG', captionEn: 'THINGS · SHADOW & GRAIN', captionZh: '靜物 · 光影顆粒' },
            { image: './images/people/people (2).jpg', captionEn: 'PEOPLE · SLOW FOCUS', captionZh: '人物 · 慢焦距' },
            { image: './images/place/place (3).JPG', captionEn: 'PLACE · OPEN SEA', captionZh: '風景 · 開闊海面' },
            { image: './images/things/things (4).JPG', captionEn: 'THINGS · FRAGMENTS', captionZh: '靜物 · 日常片段' },
            { image: './images/people/people (5).jpg', captionEn: 'PEOPLE · OBSERVATION', captionZh: '人物 · 凝視瞬間' },
            { image: './images/place/place (4).JPG', captionEn: 'PLACE · HORIZON LINE', captionZh: '風景 · 海平線' },
            { image: './images/people/people (14).jpg', captionEn: 'PEOPLE · INTIMACY', captionZh: '人物 · 靜謐溫度' },
            { image: './images/place/place (5).JPG', captionEn: 'PLACE · EBB & FLOW', captionZh: '風景 · 潮汐進退' }
        ]
    },
    about: {
        avatar: './images/people/people (4).jpg',
        avatarFocal: '50% 30%',
        avatarScale: 1,
        eyebrowEn: 'MANIFESTO · TAIHAI ARCHIVE',
        eyebrowZh: '宣言 · 太海影像檔案館',
        titleEn: 'You Already Know <i>the Difference.</i>',
        titleZh: '你早就知道<i>這兩者的差別。</i>',
        subtitleEn: 'BETWEEN A FRAME THAT MERELY RECORDS, AND ONE THAT STAYS',
        subtitleZh: '一張只是拍下來的照片，和一張能留下來的影像',
        bodyEn: "AI can now generate a million images in a second—sharp, flawless, polished. Yet what stops someone mid-scroll isn't speed, it's soul: the slight resistance of a manual focus ring, and light spilling through the viewfinder between the sun and the tides. The average is already covered.",
        bodyZh: '演算法每秒都能生成無數張無懈可擊的畫面，但真正能讓人停下滑動手指的，從來不是速度，而是靈魂——是手動對焦環在指尖傳來的微弱阻力，是光線穿過觀景窗、在太陽與潮汐之間緩慢落定的瞬間。平庸的標準答案已經不缺了，太海留給那些依然懂得凝視的人。',
        instagramHandle: '@sun_of_beach_photography',
        instagramUrl: 'https://www.instagram.com/sun_of_beach_photography/',
        email: 'seanmendes9066@gmail.com'
    }
};

let siteData = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA));

function normalizePath(p) {
    if (!p || typeof p !== 'string') return '';
    const trimmed = p.trim();
    if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
    if (trimmed.startsWith('./')) return trimmed;
    return './' + trimmed.replace(/^\/+/, '');
}

function parseFocalVec(focalStr, fallbackX = 0.5, fallbackY = 0.5) {
    const m = String(focalStr || '').match(/(\d+(?:\.\d+)?)%?\s+(\d+(?:\.\d+)?)%?/);
    if (!m) return [fallbackX, fallbackY];
    return [
        Math.max(0, Math.min(1, Number(m[1]) / 100)),
        Math.max(0, Math.min(1, Number(m[2]) / 100))
    ];
}

function clampCoverScale(val) {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 1) return 1;
    return Math.min(2.5, n);
}

// 非破壞性焦點＋縮放樣式：以焦點為基準向外縮放，跨裝置絕不留黑邊
function applyCoverFraming(imgEl, focalStr, scaleVal) {
    if (!imgEl) return;
    const focal = focalStr || '50% 50%';
    const scale = clampCoverScale(scaleVal);
    imgEl.style.objectPosition = focal;
    imgEl.style.transformOrigin = focal;
    imgEl.style.transform = scale > 1.001 ? `scale(${scale.toFixed(3)})` : '';
}

function formatRichText(str) {
    if (!str) return '';
    return String(str).replace(/\r?\n/g, '<br>');
}

function showSiteToast(msg, ms = 2800) {
    const el = document.getElementById('site-toast');
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), ms);
}

async function copyTextToClipboard(text) {
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (e) {}
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        return true;
    } catch (e) {
        return false;
    }
}

// ==========================================
// 動態路由與深度連結引擎（History API：?view=people&plate=03）
// ==========================================
const VALID_VIEWS = new Set(['all', 'moment', 'people', 'things', 'place']);
let pendingDeepLinkPlate = null; // 1-based plate number requested by URL or popstate

function parseRouteFromUrl() {
    try {
        const params = new URLSearchParams(window.location.search);
        const rawView = (params.get('view') || 'all').toLowerCase().trim();
        const isAbout = rawView === 'about' || rawView === 'info';
        const view = VALID_VIEWS.has(rawView) ? rawView : 'all';
        const rawPlate = parseInt(params.get('plate') || '', 10);
        const plate = Number.isFinite(rawPlate) && rawPlate >= 1 ? rawPlate : null;
        return { view, plate, scrollAbout: isAbout };
    } catch (e) {
        return { view: 'all', plate: null, scrollAbout: false };
    }
}

function buildPlateShareUrl(view, plateOneBased) {
    try {
        const u = new URL(window.location.href);
        u.search = '';
        u.hash = '';
        const targetView = VALID_VIEWS.has(view) ? view : 'all';
        if (targetView !== 'all') u.searchParams.set('view', targetView);
        if (plateOneBased && plateOneBased >= 1) {
            if (targetView === 'all') u.searchParams.set('view', 'all');
            u.searchParams.set('plate', String(plateOneBased).padStart(2, '0'));
        }
        return u.toString();
    } catch (e) {
        return window.location.href;
    }
}

function syncUrlState(view, plateOneBased = null, replace = false) {
    if (window.location.protocol === 'file:' || !window.history) return;
    try {
        const targetView = VALID_VIEWS.has(view) ? view : 'all';
        const nextUrl = buildPlateShareUrl(targetView, plateOneBased);
        const stateObj = { view: targetView, plate: plateOneBased || null };
        if (nextUrl === window.location.href && !replace) return;
        if (replace) window.history.replaceState(stateObj, '', nextUrl);
        else window.history.pushState(stateObj, '', nextUrl);
    } catch (e) {}
}

// ==========================================
// 平滑捲動 Lenis
// ==========================================
const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);

let resizeTimer;
const resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { ScrollTrigger.refresh(); }, 250);
});
resizeObserver.observe(document.body);

// ==========================================
// 載入後台 JSON 設定（含超時保護與安全備援）
// ==========================================
async function fetchJsonSafe(path) {
    if (window.location.protocol === 'file:') return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1600);
    try {
        const res = await fetch(`${path}?t=${Date.now()}`, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        clearTimeout(timer);
        return null;
    }
}

async function loadAllSiteData() {
    const [home, galleries, moment, about] = await Promise.all([
        fetchJsonSafe('./data/home.json'),
        fetchJsonSafe('./data/galleries.json'),
        fetchJsonSafe('./data/moment.json'),
        fetchJsonSafe('./data/about.json')
    ]);

    if (home) {
        siteData.home = {
            ...siteData.home,
            ...home,
            heroScale: clampCoverScale(home.heroScale ?? siteData.home.heroScale),
            featuredPhotos: Array.isArray(home.featuredPhotos) ? home.featuredPhotos : [],
            act1: { ...siteData.home.act1, ...(home.act1 || {}) },
            act2: { ...siteData.home.act2, ...(home.act2 || {}) }
        };
    }
    if (galleries) {
        ['people', 'things', 'place'].forEach(key => {
            if (galleries[key]) {
                siteData.galleries[key] = {
                    ...siteData.galleries[key],
                    ...galleries[key],
                    coverScale: clampCoverScale(galleries[key].coverScale ?? 1)
                };
            }
        });
    }
    if (moment) {
        siteData.moment = { ...siteData.moment, ...moment };
    }
    if (about) {
        siteData.about = {
            ...siteData.about,
            ...about,
            avatarScale: clampCoverScale(about.avatarScale ?? 1)
        };
    }
}

function updateDynamicNavTitles() {
    ['people', 'things', 'place'].forEach(cat => {
        const cfg = siteData.galleries[cat];
        if (!cfg) return;
        const labelEn = (cfg.navEn && cfg.navEn.trim()) || (cfg.titleEn && cfg.titleEn.trim()) || cat;
        const labelZh = (cfg.navZh && cfg.navZh.trim()) || (cfg.titleZh && cfg.titleZh.trim()) || cat;
        document.querySelectorAll(`[data-nav-cat="${cat}"][data-lang="en"]`).forEach(el => {
            el.textContent = labelEn;
        });
        document.querySelectorAll(`[data-nav-cat="${cat}"][data-lang="zh"]`).forEach(el => {
            el.textContent = labelZh;
        });
    });
}

function hydrateSiteFromData() {
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.innerHTML = formatRichText(val); };
    const setText = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.textContent = val; };
    const setImg = (id, src) => { const el = document.getElementById(id); if (el && src) el.src = normalizePath(src); };

    updateDynamicNavTitles();

    // 首頁主封面（同步套用非破壞性焦點＋縮放）
    setImg('hero-bridge-img', siteData.home.heroImage);
    applyCoverFraming(document.getElementById('hero-bridge-img'), siteData.home.heroFocal || '50% 55%', siteData.home.heroScale);

    const a1 = siteData.home.act1;
    setImg('act1-img', a1.image);
    setText('act1-plate-en', a1.plateEn);
    setText('act1-plate-zh', a1.plateZh);
    setText('act1-index-en', a1.indexEn);
    setText('act1-index-zh', a1.indexZh);
    setHtml('act1-title-en', a1.titleEn);
    setHtml('act1-title-zh', a1.titleZh);
    setHtml('act1-prose-en', a1.proseEn);
    setHtml('act1-prose-zh', a1.proseZh);
    setText('act1-sub-en', a1.subEn);
    setText('act1-sub-zh', a1.subZh);

    const a2 = siteData.home.act2;
    setImg('act2-img', a2.image);
    setText('act2-plate-en', a2.plateEn);
    setText('act2-plate-zh', a2.plateZh);
    setText('act2-index-en', a2.indexEn);
    setText('act2-index-zh', a2.indexZh);
    setHtml('act2-title-en', a2.titleEn);
    setHtml('act2-title-zh', a2.titleZh);
    setHtml('act2-prose-en', a2.proseEn);
    setHtml('act2-prose-zh', a2.proseZh);
    setText('act2-sub-en', a2.subEn);
    setText('act2-sub-zh', a2.subZh);

    setHtml('moment-top-en', siteData.moment.headlineTopEn);
    setHtml('moment-bottom-en', siteData.moment.headlineBottomEn);
    setHtml('moment-top-zh', siteData.moment.headlineTopZh);
    setHtml('moment-bottom-zh', siteData.moment.headlineBottomZh);

    // About 宣言與形象照（同步套用非破壞性焦點＋縮放）
    const ab = siteData.about;
    setImg('about-avatar-img', ab.avatar);
    applyCoverFraming(document.getElementById('about-avatar-img'), ab.avatarFocal || '50% 30%', ab.avatarScale);
    setText('about-eyebrow-en', ab.eyebrowEn);
    setText('about-eyebrow-zh', ab.eyebrowZh);
    setHtml('about-title-en', ab.titleEn);
    setHtml('about-title-zh', ab.titleZh);
    setText('about-sub-en', ab.subtitleEn);
    setText('about-sub-zh', ab.subtitleZh);
    setText('about-body-en', ab.bodyEn);
    setText('about-body-zh', ab.bodyZh);

    const igLink = document.getElementById('about-ig-link');
    if (igLink && ab.instagramUrl) igLink.href = ab.instagramUrl;
    setText('about-ig-text', ab.instagramHandle);

    const mailLink = document.getElementById('about-mail-link');
    if (mailLink && ab.email) mailLink.href = `mailto:${ab.email}`;
    setText('about-mail-text', ab.email);
}

// ==========================================
// 雙語引擎 (EN / 繁中) ＋ 可撥動式物理滑塊 ＋ 光學柔焦轉場
// ==========================================
let currentLang = 'en';
let currentViewTarget = 'all';
let langAnimTimer = null;

const i18nDict = {
    en: {
        loadMore: 'LOAD MORE PLATES',
        loading: 'LOADING...',
        endOfArchive: (n) => `${n} PHOTOGRAPHS`,
        empty: 'No photographs found.',
        tiltActive: 'TILT ON',
        selectedTitle: 'SELECTED PLATES',
        copiedBrief: 'Inquiry brief copied — ready to paste!',
        openingMail: 'Opening mail app with your brief...',
        copiedPlateLink: 'Direct link copied — ready for IG Story link sticker!',
        generatingStory: 'Rendering 9:16 IG Story card...',
        storySaved: 'IG Story card saved & link copied!',
        storyFallback: 'Direct link copied — paste to IG Story!'
    },
    zh: {
        loadMore: '載入更多作品',
        loading: '正在載入...',
        endOfArchive: (n) => `本系列共 ${n} 件作品`,
        empty: '尚未新增照片。',
        tiltActive: '體感開啟',
        selectedTitle: '精選影像圖錄',
        copiedBrief: '已複製洽談摘要，可直接貼上至 IG 或信箱！',
        openingMail: '正在為你開啟郵件軟體...',
        copiedPlateLink: '已複製這張作品連結！貼進 IG 限動連結貼紙即可導流。',
        generatingStory: '正在繪製 9:16 專屬 IG 限動分享卡...',
        storySaved: '已儲存 IG 限動分享卡，連結也同步複製好了！',
        storyFallback: '已為你複製單張作品專屬連結，可直接分享至限動！'
    }
};

function updateSeriesHeroContent() {
    const hero = document.getElementById('series-hero');
    const cfg = siteData.galleries[currentViewTarget];
    if (!hero || !cfg) return;

    const imgEl = document.getElementById('series-hero-img');
    const titleEl = document.getElementById('series-hero-title');
    const descEl = document.getElementById('series-hero-desc');

    if (imgEl && cfg.cover) imgEl.src = normalizePath(cfg.cover);
    applyCoverFraming(imgEl, cfg.coverFocal || '50% 35%', cfg.coverScale);
    if (titleEl) titleEl.textContent = currentLang === 'zh' ? cfg.titleZh : cfg.titleEn;
    if (descEl) descEl.textContent = currentLang === 'zh' ? cfg.descZh : cfg.descEn;
}

function triggerLangOpticalEffect() {
    document.body.classList.remove('lang-switching');
    void document.body.offsetWidth;
    document.body.classList.add('lang-switching');
    clearTimeout(langAnimTimer);
    langAnimTimer = setTimeout(() => {
        document.body.classList.remove('lang-switching');
    }, 390);
}

function setLanguage(lang, animated = false) {
    const targetLang = (lang === 'zh') ? 'zh' : 'en';
    const changed = targetLang !== currentLang;
    currentLang = targetLang;

    document.documentElement.setAttribute('data-site-lang', targetLang);
    document.documentElement.setAttribute('lang', targetLang === 'zh' ? 'zh-Hant' : 'en');
    try { localStorage.setItem('taihai_lang', targetLang); } catch (e) {}

    const pill = document.getElementById('lang-toggle-btn');
    if (pill) {
        pill.classList.toggle('is-zh', targetLang === 'zh');
        pill.setAttribute('aria-checked', String(targetLang === 'zh'));
        const thumb = pill.querySelector('.lang-thumb');
        if (thumb) thumb.style.transform = '';
    }

    document.querySelectorAll('.lang-opt[data-lang-opt]').forEach(opt => {
        opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === targetLang);
    });

    const archiveLabel = document.getElementById('archive-section-label');
    if (archiveLabel) archiveLabel.textContent = i18nDict[targetLang].selectedTitle;

    updateSeriesHeroContent();

    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.textContent = loadMoreBtn.classList.contains('is-loading')
            ? i18nDict[targetLang].loading
            : i18nDict[targetLang].loadMore;
    }

    const endMark = document.querySelector('.archive-end-mark');
    if (endMark) {
        endMark.textContent = i18nDict[targetLang].endOfArchive(loadedGalleryItems.length);
    }

    const motionBtn = document.getElementById('motion-toggle-btn');
    if (motionBtn && motionBtn.classList.contains('active')) {
        motionBtn.textContent = i18nDict[targetLang].tiltActive;
    }

    document.querySelectorAll('.editorial-hero').forEach(section => {
        const rect = section.getBoundingClientRect();
        if (section.dataset.revealed === '1' || rect.top < window.innerHeight * 0.92) {
            section.dataset.revealed = '1';
            section.querySelectorAll('.hero-left-image, .gsap-hero-title, .gsap-hero-prose, .gsap-hero-subtitle').forEach(el => {
                gsap.set(el, { autoAlpha: 1, y: 0 });
            });
        }
    });

    const aboutSection = document.getElementById('about');
    if (aboutSection && (aboutSection.dataset.revealed === '1' || aboutSection.getBoundingClientRect().top < window.innerHeight)) {
        aboutSection.dataset.revealed = '1';
        gsap.set('#about .ink-char', { opacity: 1, y: 0 });
    }

    if (document.getElementById('lightbox')?.classList.contains('show')) {
        updateLightboxMetadata();
    }

    if (animated && changed) {
        triggerLangOpticalEffect();
    }

    ScrollTrigger.refresh();
}

function initSwipeableLangToggle() {
    const pill = document.getElementById('lang-toggle-btn');
    if (!pill) return;
    const thumb = pill.querySelector('.lang-thumb');
    const enOpt = pill.querySelector('[data-lang-opt="en"]');
    const zhOpt = pill.querySelector('[data-lang-opt="zh"]');

    let dragging = false;
    let startX = 0;
    let startProg = 0;
    let currentProg = 0;
    let movedPx = 0;

    const getTravelWidth = () => Math.max(24, (pill.clientWidth - 6) / 2);

    const previewProgress = (prog) => {
        const clamped = Math.max(0, Math.min(1, prog));
        currentProg = clamped;
        if (thumb) thumb.style.transform = `translateX(${(clamped * 100).toFixed(1)}%)`;
        const isZhNow = clamped >= 0.5;
        if (enOpt) enOpt.classList.toggle('active', !isZhNow);
        if (zhOpt) zhOpt.classList.toggle('active', isZhNow);
    };

    pill.addEventListener('pointerdown', (e) => {
        dragging = true;
        startX = e.clientX;
        startProg = currentLang === 'zh' ? 1 : 0;
        currentProg = startProg;
        movedPx = 0;
        pill.classList.add('is-dragging');
        try { pill.setPointerCapture(e.pointerId); } catch (err) {}
    });

    pill.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        movedPx = Math.max(movedPx, Math.abs(dx));
        if (movedPx > 3) {
            previewProgress(startProg + dx / getTravelWidth());
        }
    });

    const finishDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        pill.classList.remove('is-dragging');
        try { pill.releasePointerCapture(e.pointerId); } catch (err) {}

        if (thumb) thumb.style.transform = '';

        if (movedPx < 6) {
            setLanguage(currentLang === 'en' ? 'zh' : 'en', true);
        } else {
            const target = currentProg >= 0.5 ? 'zh' : 'en';
            setLanguage(target, true);
        }
    };

    pill.addEventListener('pointerup', finishDrag);
    pill.addEventListener('pointercancel', finishDrag);

    pill.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setLanguage(currentLang === 'en' ? 'zh' : 'en', true);
        }
    });
}

// ==========================================
// 頁首透明白字 / 暖米白深字 自動切換
// ==========================================
function updateHeaderAppearance() {
    const header = document.getElementById('main-header');
    if (!header) return;

    if (document.body.classList.contains('moment-mode')) {
        header.classList.add('on-cover');
        return;
    }

    const activeHero = document.body.classList.contains('category-view')
        ? document.getElementById('series-hero')
        : document.getElementById('cover-hero');

    const isHeroVisible = activeHero && !activeHero.classList.contains('hide');
    if (isHeroVisible && window.scrollY < (activeHero.offsetHeight - 72)) {
        header.classList.add('on-cover');
    } else {
        header.classList.remove('on-cover');
    }
}
window.addEventListener('scroll', updateHeaderAppearance, { passive: true });
window.addEventListener('resize', updateHeaderAppearance, { passive: true });

// ==========================================
// WebGL 動態海浪著色器（同步支援後台裁切焦點 u_focal ＋ 非破壞性縮放 u_scale）
// ==========================================
function initOceanWaveShader() {
    const canvas = document.getElementById('ocean-canvas');
    const img = document.getElementById('hero-bridge-img');
    const cover = document.getElementById('cover-hero');
    if (!canvas || !img || !cover) return;

    const startWebGL = () => {
        const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
                   canvas.getContext('experimental-webgl');
        if (!gl) return;

        const vsSource = `
            attribute vec2 a_pos;
            varying vec2 v_uv;
            void main() {
                v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
                gl_Position = vec4(a_pos, 0.0, 1.0);
            }
        `;

        const fsSource = `
            precision mediump float;
            uniform sampler2D u_tex;
            uniform vec2 u_res;
            uniform vec2 u_imgRes;
            uniform float u_time;
            uniform vec2 u_mouse;
            uniform vec2 u_focal;
            uniform float u_scale;
            varying vec2 v_uv;

            void main() {
                float canvasAspect = u_res.x / u_res.y;
                float imgAspect = u_imgRes.x / u_imgRes.y;

                // 與 CSS transform-origin: u_focal + transform: scale(u_scale) 完全等價
                vec2 uv = u_focal + (v_uv - u_focal) / max(1.0, u_scale);

                if (canvasAspect > imgAspect) {
                    float scaleY = imgAspect / canvasAspect;
                    uv.y = uv.y * scaleY + (1.0 - scaleY) * u_focal.y;
                } else {
                    float scaleX = canvasAspect / imgAspect;
                    uv.x = uv.x * scaleX + (1.0 - scaleX) * u_focal.x;
                }

                float horizon = 0.49;
                float waterMask = smoothstep(horizon, horizon + 0.055, uv.y);
                float depth = clamp((uv.y - horizon) / (1.0 - horizon), 0.0, 1.0);

                float t = u_time;
                float w1 = sin(uv.y * 24.0 - t * 1.15 + uv.x * 5.2);
                float w2 = sin(uv.y * 42.0 - t * 1.68 - uv.x * 9.5 + 1.4);
                float w3 = cos(uv.y * 70.0 + t * 2.15 + uv.x * 16.0);

                float persp = 0.32 + depth * 0.68;
                float dx = (w1 * 0.0046 + w2 * 0.0024 + w3 * 0.0011) * waterMask * persp;
                float dy = (w1 * 0.0024 - w2 * 0.0014) * waterMask * persp;
                dx += (u_mouse.x - 0.5) * 0.004 * waterMask * depth;

                vec2 finalUV = clamp(uv + vec2(dx, dy), 0.002, 0.998);
                vec4 color = texture2D(u_tex, finalUV);

                float crest = pow(max(0.0, (w1 * 0.6 + w2 * 0.4) * 0.5 + 0.5), 3.0);
                vec3 duskGlint = vec3(1.0, 0.78, 0.56) * crest * waterMask * (0.045 * (1.0 - depth * 0.45));
                color.rgb += duskGlint;

                gl_FragColor = color;
            }
        `;

        const compile = (type, src) => {
            const s = gl.createShader(type);
            gl.shaderSource(s, src);
            gl.compileShader(s);
            return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
        };

        const vs = compile(gl.VERTEX_SHADER, vsSource);
        const fs = compile(gl.FRAGMENT_SHADER, fsSource);
        if (!vs || !fs) return;

        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
        const posLoc = gl.getAttribLocation(prog, 'a_pos');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        try {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        } catch (e) {
            return;
        }

        const uRes = gl.getUniformLocation(prog, 'u_res');
        const uImgRes = gl.getUniformLocation(prog, 'u_imgRes');
        const uTime = gl.getUniformLocation(prog, 'u_time');
        const uMouse = gl.getUniformLocation(prog, 'u_mouse');
        const uFocal = gl.getUniformLocation(prog, 'u_focal');
        const uScale = gl.getUniformLocation(prog, 'u_scale');

        const resizeCanvas = () => {
            const isMobile = window.innerWidth <= 768;
            const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
            const w = Math.max(1, Math.floor(cover.clientWidth * dpr));
            const h = Math.max(1, Math.floor(cover.clientHeight * dpr));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
                gl.viewport(0, 0, w, h);
            }
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        gl.uniform2f(uImgRes, img.naturalWidth, img.naturalHeight);
        const [fx, fy] = parseFocalVec(siteData.home.heroFocal, 0.5, 0.55);
        gl.uniform2f(uFocal, fx, fy);
        gl.uniform1f(uScale, clampCoverScale(siteData.home.heroScale));

        let mouseX = 0.5, targetMouseX = 0.5;
        window.addEventListener('mousemove', (e) => { targetMouseX = e.clientX / window.innerWidth; }, { passive: true });

        document.body.classList.add('ocean-webgl-active');
        const startTime = performance.now();

        const render = (now) => {
            requestAnimationFrame(render);
            if (document.hidden || cover.classList.contains('hide') || window.scrollY > cover.offsetHeight + 80) return;
            resizeCanvas();
            mouseX += (targetMouseX - mouseX) * 0.04;
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, (now - startTime) * 0.001);
            gl.uniform2f(uMouse, mouseX, 0.5);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
        };
        requestAnimationFrame(render);
    };

    if (img.complete && img.naturalWidth > 0) {
        startWebGL();
    } else {
        img.addEventListener('load', startWebGL, { once: true });
    }
}

// ==========================================
// 圖片驗證快取工具
// ==========================================
const imageProbeCache = new Map();

function probeImage(src, allowCaseRetry = true) {
    const cleanSrc = normalizePath(src);
    if (imageProbeCache.has(cleanSrc)) return imageProbeCache.get(cleanSrc);

    const promise = new Promise((resolve) => {
        const tryLoad = (url, retried) => {
            const img = new Image();
            img.decoding = 'async';
            img.onload = () => resolve({ ok: true, src: url, width: img.naturalWidth || 4, height: img.naturalHeight || 5 });
            img.onerror = () => {
                if (allowCaseRetry && !retried && /\.(jpg|JPG)$/.test(url)) {
                    const ext = url.split('.').pop();
                    tryLoad(url.replace('.' + ext, ext === 'jpg' ? '.JPG' : '.jpg'), true);
                } else {
                    resolve({ ok: false });
                }
            };
            img.src = url;
        };
        tryLoad(cleanSrc, false);
    });

    imageProbeCache.set(cleanSrc, promise);
    return promise;
}

function buildCategorySourceList(categoryKey) {
    const cfg = siteData.galleries[categoryKey];
    const zhCatMap = {
        people: (siteData.galleries.people?.navZh) || '人物',
        things: (siteData.galleries.things?.navZh) || '靜物',
        place: (siteData.galleries.place?.navZh) || '風景'
    };
    const enCatMap = {
        people: ((siteData.galleries.people?.navEn) || 'PEOPLE').toUpperCase(),
        things: ((siteData.galleries.things?.navEn) || 'THINGS').toUpperCase(),
        place: ((siteData.galleries.place?.navEn) || 'PLACE').toUpperCase()
    };
    const list = [];
    const seen = new Set();

    if (cfg && Array.isArray(cfg.photos)) {
        cfg.photos.forEach((p, idx) => {
            const src = normalizePath(p.image);
            const srcKey = src.toLowerCase();
            if (!src || seen.has(srcKey)) return;
            seen.add(srcKey);
            const num = String(idx + 1).padStart(2, '0');
            list.push({
                src,
                category: categoryKey,
                captionEn: p.captionEn || `${enCatMap[categoryKey] || categoryKey.toUpperCase()} · PLATE ${num}`,
                captionZh: p.captionZh || `${zhCatMap[categoryKey] || categoryKey} · 圖錄 ${num}`,
                metaEn: p.metaEn || p.meta || '',
                metaZh: p.metaZh || p.meta || '',
                lqip: p.lqip || '',
                color: p.color || '',
                isCms: true
            });
        });
    }

    if (!cfg || cfg.useLegacyFolder !== false) {
        const count = (cfg && Number(cfg.legacyCount)) || 30;
        const defaultExt = categoryKey === 'people' ? 'jpg' : 'JPG';
        for (let i = 1; i <= count; i++) {
            const src = `./images/${categoryKey}/${categoryKey} (${i}).${defaultExt}`;
            const srcKey = src.toLowerCase();
            if (seen.has(srcKey)) continue;
            seen.add(srcKey);
            const num = String(i).padStart(2, '0');
            list.push({
                src,
                category: categoryKey,
                captionEn: `${enCatMap[categoryKey] || categoryKey.toUpperCase()} · PLATE ${num}`,
                captionZh: `${zhCatMap[categoryKey] || categoryKey} · 圖錄 ${num}`,
                metaEn: '',
                metaZh: '',
                lqip: '',
                color: '',
                isCms: false
            });
        }
    }

    return list;
}

function getFeaturedSourceList() {
    const zhCatMap = { people: '人物', things: '靜物', place: '風景' };
    const picked = [];
    const seen = new Set();

    if (Array.isArray(siteData.home.featuredPhotos) && siteData.home.featuredPhotos.length > 0) {
        const custom = [];
        siteData.home.featuredPhotos.forEach((p, idx) => {
            const src = normalizePath(p.image);
            const key = src.toLowerCase();
            if (!src || seen.has(key)) return;
            seen.add(key);
            const num = String(idx + 1).padStart(2, '0');
            custom.push({
                src,
                category: 'featured',
                captionEn: p.captionEn || `SELECTED · PLATE ${num}`,
                captionZh: p.captionZh || `精選 · 圖錄 ${num}`,
                metaEn: p.metaEn || p.meta || '',
                metaZh: p.metaZh || p.meta || '',
                lqip: p.lqip || '',
                color: p.color || '',
                isCms: true
            });
        });
        if (custom.length > 0) return custom;
    }

    ['people', 'things', 'place'].forEach((cat) => {
        const photos = siteData.galleries[cat]?.photos || [];
        photos.slice(0, 2).forEach((p, idx) => {
            const src = normalizePath(p.image);
            const key = src.toLowerCase();
            if (!src || seen.has(key)) return;
            seen.add(key);
            const num = String(idx + 1).padStart(2, '0');
            picked.push({
                src,
                category: cat,
                captionEn: p.captionEn || `${cat.toUpperCase()} · PLATE ${num}`,
                captionZh: p.captionZh || `${zhCatMap[cat]} · 圖錄 ${num}`,
                metaEn: p.metaEn || p.meta || '',
                metaZh: p.metaZh || p.meta || '',
                lqip: p.lqip || '',
                color: p.color || '',
                isCms: true
            });
        });
    });

    if (picked.length >= 3) return picked;

    return [
        { src: './images/people/people (3).jpg', category: 'people', captionEn: 'PEOPLE · UNHURRIED GAZE', captionZh: '人物 · 不被催促的凝視', metaEn: 'MANUAL FOCUS · NATURAL LIGHT', metaZh: '手動對焦 · 自然光', lqip: '', color: '', isCms: false },
        { src: './images/things/things (25).JPG', category: 'things', captionEn: 'THINGS · STILLNESS & FORM', captionZh: '靜物 · 靜止與形體', metaEn: 'MANUAL FOCUS · STILL LIFE', metaZh: '手動對焦 · 靜物光影', lqip: '', color: '', isCms: false },
        { src: './images/place/place (10).JPG', category: 'place', captionEn: 'PLACE · TIDE & HORIZON', captionZh: '風景 · 潮汐與海平面', metaEn: 'MANUAL FOCUS · OPEN WATER', metaZh: '手動對焦 · 海平面', lqip: '', color: '', isCms: false },
        { src: './images/people/people (4).jpg', category: 'people', captionEn: 'PEOPLE · QUIET PRESENCE', captionZh: '人物 · 安靜的存在', metaEn: 'MANUAL FOCUS · PORTRAIT', metaZh: '手動對焦 · 人物凝視', lqip: '', color: '', isCms: false },
        { src: './images/place/place (2).JPG', category: 'place', captionEn: 'PLACE · STEEL & WATER', captionZh: '風景 · 鋼鐵與海面', metaEn: 'MANUAL FOCUS · COASTAL DUSK', metaZh: '手動對焦 · 暮色海岸', lqip: '', color: '', isCms: false },
        { src: './images/things/things (1).JPG', category: 'things', captionEn: 'THINGS · AFTERGLOW', captionZh: '靜物 · 餘暉微光', metaEn: 'MANUAL FOCUS · FADING LIGHT', metaZh: '手動對焦 · 餘暉微光', lqip: '', color: '', isCms: false }
    ];
}

// ==========================================
// MOMENT：深海暮色 3D 恆速流動畫廊
// ==========================================
let streamInitialized = false;
let streamCards = [];
let momentPhotosCache = [];
let streamOffset = 0, targetStreamOffset = 0;
let streamRotY = 0, targetStreamRotY = 0;
let streamTiltX = -4, targetStreamTiltX = -4;
let isStreamDragging = false;
let isHoveringStreamCard = false;
let streamMotionEnabled = false;
let lastStreamTime = 0;

function resetStreamView() {
    targetStreamOffset = 0;
    targetStreamRotY = 0;
    targetStreamTiltX = -4;
}

function downscaleForStream(imgEl) {
    if (window.location.protocol === 'file:' || !imgEl.naturalWidth) return;
    const maxW = 420;
    if (imgEl.naturalWidth <= maxW) return;
    try {
        const ratio = maxW / imgEl.naturalWidth;
        const c = document.createElement('canvas');
        c.width = maxW;
        c.height = Math.round(imgEl.naturalHeight * ratio);
        const ctx = c.getContext('2d');
        ctx.drawImage(imgEl, 0, 0, c.width, c.height);
        imgEl.src = c.toDataURL('image/jpeg', 0.82);
    } catch (e) {}
}

function initMomentStream() {
    const stage = document.getElementById('moment-stage');
    const viewport = document.getElementById('tornado-viewport');
    const pivot = document.getElementById('tornado-pivot');
    const resetBtn = document.getElementById('reset-tornado-btn');
    const motionBtn = document.getElementById('motion-toggle-btn');
    if (!stage || !viewport || !pivot) return;

    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (motionBtn) motionBtn.style.display = isTouchDevice ? 'inline-block' : 'none';

    if (!streamInitialized) {
        const rawPhotos = (siteData.moment.photos && siteData.moment.photos.length)
            ? siteData.moment.photos
            : DEFAULT_SITE_DATA.moment.photos;

        const streamPhotos = rawPhotos.map((p, idx) => ({
            src: normalizePath(p.image),
            captionEn: p.captionEn || `MOMENT · PLATE ${idx + 1}`,
            captionZh: p.captionZh || `瞬間 · 圖錄 ${idx + 1}`,
            metaEn: p.metaEn || p.meta || '',
            metaZh: p.metaZh || p.meta || ''
        }));
        momentPhotosCache = streamPhotos;

        const fallbackPool = [
            './images/people/people (3).jpg',
            './images/place/place (2).JPG',
            './images/things/things (25).JPG',
            './images/people/people (4).jpg',
            './images/place/place (10).JPG',
            './images/things/things (1).JPG'
        ];
        let fallbackCursor = 0;

        streamPhotos.forEach((photo, idx) => {
            const card = document.createElement('div');
            card.className = 'stream-card';

            const img = document.createElement('img');
            img.src = photo.src;
            img.alt = photo.captionEn;
            img.decoding = 'async';

            const shade = document.createElement('div');
            shade.className = 'stream-shade';

            img.onload = function() {
                if (!this.dataset.downscaled) {
                    this.dataset.downscaled = '1';
                    downscaleForStream(this);
                }
            };
            img.onerror = function() {
                if (!this.dataset.retried && /\.(jpg|JPG)$/.test(photo.src)) {
                    this.dataset.retried = '1';
                    const ext = photo.src.split('.').pop();
                    this.src = photo.src.replace('.' + ext, ext === 'jpg' ? '.JPG' : '.jpg');
                } else if (!this.dataset.replaced) {
                    this.dataset.replaced = '1';
                    const rep = fallbackPool[fallbackCursor % fallbackPool.length];
                    fallbackCursor++;
                    photo.src = rep;
                    this.src = rep;
                }
            };

            card.appendChild(img);
            card.appendChild(shade);

            card.addEventListener('mouseenter', () => { isHoveringStreamCard = true; });
            card.addEventListener('mouseleave', () => { isHoveringStreamCard = false; });

            let downX = 0, downY = 0;
            card.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
            card.addEventListener('pointerup', (e) => {
                if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
                    currentPhotoList = streamPhotos;
                    activePhotoIndex = idx;
                    openLightbox(photo.src, { pushHistory: true });
                }
            });

            pivot.appendChild(card);
            streamCards.push({ el: card, shade });
        });

        let prevX = 0, prevY = 0;
        viewport.addEventListener('pointerdown', (e) => {
            isStreamDragging = true;
            prevX = e.clientX;
            prevY = e.clientY;
        });

        window.addEventListener('pointermove', (e) => {
            if (!isStreamDragging || !document.body.classList.contains('moment-mode')) return;
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;

            targetStreamRotY += dx * 0.24;
            targetStreamOffset -= dy * 0.00045;
            targetStreamTiltX = Math.max(-14, Math.min(8, targetStreamTiltX - dy * 0.02));
        });

        window.addEventListener('pointerup', () => { isStreamDragging = false; });

        stage.addEventListener('wheel', (e) => {
            if (!document.body.classList.contains('moment-mode')) return;
            e.preventDefault();
            targetStreamOffset += e.deltaY * 0.00022;
            targetStreamRotY -= e.deltaY * 0.03;
        }, { passive: false });

        window.addEventListener('keydown', (e) => {
            if (!document.body.classList.contains('moment-mode')) return;
            if (document.getElementById('lightbox')?.classList.contains('show')) return;
            if (document.getElementById('inquiry-drawer')?.classList.contains('open')) return;

            if (e.key === 'ArrowLeft') targetStreamRotY += 26;
            else if (e.key === 'ArrowRight') targetStreamRotY -= 26;
            else if (e.key === 'ArrowUp') targetStreamOffset -= 0.05;
            else if (e.key === 'ArrowDown') targetStreamOffset += 0.05;
            else if (e.key === 'Home') { e.preventDefault(); resetStreamView(); }
        });

        if (motionBtn) {
            motionBtn.addEventListener('click', async () => {
                if (streamMotionEnabled) return;
                try {
                    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                        const res = await DeviceOrientationEvent.requestPermission();
                        if (res !== 'granted') return;
                    }
                    window.addEventListener('deviceorientation', (e) => {
                        if (!document.body.classList.contains('moment-mode') || isStreamDragging) return;
                        if (typeof e.gamma === 'number') targetStreamRotY += e.gamma * 0.025;
                    }, { passive: true });
                    streamMotionEnabled = true;
                    motionBtn.textContent = i18nDict[currentLang].tiltActive;
                    motionBtn.classList.add('active');
                } catch (err) {}
            });
        }

        lastStreamTime = performance.now();
        gsap.ticker.add(() => {
            const now = performance.now();
            const dt = Math.min(0.05, Math.max(0.001, (now - lastStreamTime) / 1000));
            lastStreamTime = now;

            if (!document.body.classList.contains('moment-mode')) return;

            if (!isStreamDragging && !isHoveringStreamCard) {
                targetStreamOffset += 0.024 * dt;
                targetStreamRotY -= 5.5 * dt;
            }

            const ease = 1 - Math.exp(-5.5 * dt);
            streamOffset += (targetStreamOffset - streamOffset) * ease;
            streamRotY += (targetStreamRotY - streamRotY) * ease;
            streamTiltX += (targetStreamTiltX - streamTiltX) * ease;

            const isMobile = window.innerWidth <= 768;
            const radius = isMobile ? 225 : 430;
            const heightSpan = isMobile ? 960 : 1320;
            const totalTurnsDeg = 580;
            const count = streamCards.length;

            pivot.style.transform = `rotateX(${streamTiltX.toFixed(2)}deg) rotateZ(-5deg)`;

            for (let i = 0; i < count; i++) {
                const item = streamCards[i];
                const rawP = (i / count) + streamOffset;
                const p = ((rawP % 1) + 1) % 1;

                const angleDeg = (p - 0.5) * totalTurnsDeg + streamRotY;
                const rad = (angleDeg * Math.PI) / 180;
                const x = Math.sin(rad) * radius;
                const z = Math.cos(rad) * radius;
                const y = (0.5 - p) * heightSpan;

                const edgeIn = Math.min(1, p / 0.2);
                const edgeOut = Math.min(1, (1 - p) / 0.2);
                const edgeFade = (0.5 - 0.5 * Math.cos(edgeIn * Math.PI)) * (0.5 - 0.5 * Math.cos(edgeOut * Math.PI));

                const frontness = (Math.cos(rad) + 1) * 0.5;
                const alpha = edgeFade * (0.42 + frontness * 0.58);
                const shadeAlpha = (1 - frontness) * 0.62;

                item.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${angleDeg.toFixed(1)}deg)`;
                item.el.style.opacity = alpha.toFixed(3);
                item.shade.style.opacity = shadeAlpha.toFixed(2);
            }
        });

        streamInitialized = true;
    }

    if (resetBtn) resetBtn.onclick = resetStreamView;
    lastStreamTime = performance.now();
    resetStreamView();
    stage.focus({ preventScroll: true });

    // 若網址帶有 ?view=moment&plate=XX，直接開啟對應燈箱
    if (pendingDeepLinkPlate && momentPhotosCache.length > 0) {
        const idx = Math.max(0, Math.min(momentPhotosCache.length - 1, pendingDeepLinkPlate - 1));
        pendingDeepLinkPlate = null;
        currentPhotoList = momentPhotosCache;
        activePhotoIndex = idx;
        openLightbox(momentPhotosCache[idx].src, { pushHistory: false });
    }
}

// ==========================================
// Fine Art 高密度三欄無框瀑布流引擎 ＋ LQIP 顯影預覽
// ==========================================
let activeRenderSession = 0;
let currentSourceList = [];
let scanCursor = 0;
let loadedGalleryItems = [];
let masonryColumns = [];
let masonryHeights = [];
let currentColCount = 0;
let isLoadingBatch = false;
let isArchiveExhausted = false;
const BATCH_SIZE = 15;

let currentPhotoList = [];
let activePhotoIndex = 0;

function getTargetColumnCount() {
    return window.innerWidth <= 640 ? 2 : 3;
}

function setupMasonryColumns(gallery) {
    const colCount = getTargetColumnCount();
    currentColCount = colCount;
    gallery.innerHTML = '';
    masonryColumns = [];
    masonryHeights = [];

    for (let i = 0; i < colCount; i++) {
        const col = document.createElement('div');
        col.className = 'masonry-col';
        gallery.appendChild(col);
        masonryColumns.push(col);
        masonryHeights.push(0);
    }
}

function getShortestColumnIndex() {
    let minIdx = 0;
    for (let i = 1; i < masonryHeights.length; i++) {
        if (masonryHeights[i] < masonryHeights[minIdx]) minIdx = i;
    }
    return minIdx;
}

function createFramelessCard(item, globalIndex) {
    const card = document.createElement('div');
    card.className = 'gallery-item';

    if (item.color) {
        card.style.backgroundColor = item.color;
    }
    if (item.lqip) {
        const lqipLayer = document.createElement('div');
        lqipLayer.className = 'lqip-layer';
        lqipLayer.style.backgroundImage = `url("${item.lqip}")`;
        card.appendChild(lqipLayer);
    }

    const img = document.createElement('img');
    img.alt = item.captionEn || 'TAIHAI Photograph';
    img.loading = 'lazy';
    img.decoding = 'async';

    const markLoaded = () => {
        if (!card.classList.contains('is-loaded')) {
            card.classList.add('is-loaded');
        }
    };
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markLoaded, { once: true });
    img.src = item.src;

    if (img.complete && img.naturalWidth > 0) {
        requestAnimationFrame(markLoaded);
    } else {
        setTimeout(markLoaded, 1200);
    }

    card.addEventListener('click', () => {
        currentPhotoList = loadedGalleryItems;
        activePhotoIndex = globalIndex;
        openLightbox(item.src, { pushHistory: true });
    });

    card.appendChild(img);
    return card;
}

function updateGalleryFooterControls(isFeatured) {
    const container = document.getElementById('gallery-footer-controls');
    if (!container) return;
    container.innerHTML = '';
    if (isFeatured) return;

    if (!isArchiveExhausted) {
        const btn = document.createElement('button');
        btn.id = 'load-more-btn';
        btn.className = 'load-more-btn';
        btn.textContent = i18nDict[currentLang].loadMore;

        btn.addEventListener('click', () => {
            if (isLoadingBatch || isArchiveExhausted) return;
            loadMoreBatch(activeRenderSession, false);
        });
        container.appendChild(btn);
    } else if (loadedGalleryItems.length > 0) {
        const endMark = document.createElement('div');
        endMark.className = 'archive-end-mark';
        endMark.textContent = i18nDict[currentLang].endOfArchive(loadedGalleryItems.length);
        container.appendChild(endMark);
    }
}

async function loadMoreBatch(sessionId, isFeatured) {
    const gallery = document.getElementById('gallery');
    const btn = document.getElementById('load-more-btn');
    isLoadingBatch = true;

    if (btn) {
        btn.disabled = true;
        btn.classList.add('is-loading');
        btn.textContent = i18nDict[currentLang].loading;
    }

    const targetCount = isFeatured ? currentSourceList.length : BATCH_SIZE;
    let addedInThisBatch = 0;
    let consecutiveMisses = 0;
    const WAVE_SIZE = 6;

    while (addedInThisBatch < targetCount && scanCursor < currentSourceList.length && consecutiveMisses < 5) {
        if (sessionId !== activeRenderSession) return;

        const slice = currentSourceList.slice(scanCursor, scanCursor + WAVE_SIZE);
        scanCursor += slice.length;

        const wavePromises = slice.map(async (photo) => {
            const probe = await probeImage(photo.src, !photo.isCms);
            if (sessionId !== activeRenderSession) return;

            if (probe.ok) {
                consecutiveMisses = 0;
                const item = {
                    ...photo,
                    src: probe.src,
                    aspect: probe.height / probe.width
                };
                const globalIndex = loadedGalleryItems.length;
                loadedGalleryItems.push(item);
                addedInThisBatch++;

                const colIdx = getShortestColumnIndex();
                const card = createFramelessCard(item, globalIndex);
                gsap.set(card, { y: 18, autoAlpha: 0 });

                masonryColumns[colIdx].appendChild(card);
                masonryHeights[colIdx] += (item.aspect || 1.25) + 0.05;

                gsap.to(card, {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.48,
                    ease: 'power2.out',
                    clearProps: 'transform'
                });
            } else {
                consecutiveMisses++;
            }
        });

        await Promise.all(wavePromises);
    }

    if (sessionId !== activeRenderSession) return;

    if (scanCursor >= currentSourceList.length || consecutiveMisses >= 5) {
        isArchiveExhausted = true;
    }

    if (loadedGalleryItems.length === 0) {
        gallery.innerHTML = `<p style="text-align:center; width:100%; padding: 60px 0; color: #555;">${i18nDict[currentLang].empty}</p>`;
    }

    currentPhotoList = loadedGalleryItems;
    isLoadingBatch = false;
    updateGalleryFooterControls(isFeatured);
    ScrollTrigger.refresh();

    // 深度連結自動展開目標圖錄（若目標超出首頁首批張數則自動續載）
    if (pendingDeepLinkPlate !== null) {
        if (loadedGalleryItems.length >= pendingDeepLinkPlate) {
            const idx = pendingDeepLinkPlate - 1;
            pendingDeepLinkPlate = null;
            activePhotoIndex = idx;
            openLightbox(loadedGalleryItems[idx].src, { pushHistory: false });
        } else if (!isArchiveExhausted && !isFeatured) {
            loadMoreBatch(sessionId, false);
        } else {
            pendingDeepLinkPlate = null;
        }
    }
}

function renderPhotos(photoArray, isFeatured = false) {
    const gallery = document.getElementById('gallery');
    const footerControls = document.getElementById('gallery-footer-controls');
    if (!gallery) return;

    activeRenderSession++;
    const sessionId = activeRenderSession;

    currentSourceList = photoArray || [];
    scanCursor = 0;
    loadedGalleryItems = [];
    isLoadingBatch = false;
    isArchiveExhausted = false;

    if (footerControls) footerControls.innerHTML = '';
    setupMasonryColumns(gallery);

    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });
    updateHeaderAppearance();

    loadMoreBatch(sessionId, isFeatured);
}

window.addEventListener('resize', () => {
    const needed = getTargetColumnCount();
    const gallery = document.getElementById('gallery');
    if (!gallery || needed === currentColCount || loadedGalleryItems.length === 0) return;

    setupMasonryColumns(gallery);
    loadedGalleryItems.forEach((item, idx) => {
        const colIdx = getShortestColumnIndex();
        const card = createFramelessCard(item, idx);
        masonryColumns[colIdx].appendChild(card);
        masonryHeights[colIdx] += (item.aspect || 1.25) + 0.05;
    });
});

// ==========================================
// 策展燈箱（雙指捏合放大 ＋ 雙擊 2× 放大平移 ＋ 左右切張 ＋ 下滑關閉 ＋ SHARE 分享卡）
// ==========================================
let lbScale = 1;
let lbPanX = 0;
let lbPanY = 0;
let lbJustPanned = false;

function clampLightboxPan() {
    const img = document.getElementById('lightbox-img');
    const stage = document.getElementById('lightbox-stage');
    if (!img || !stage || lbScale <= 1) {
        lbPanX = 0;
        lbPanY = 0;
        return;
    }
    const maxX = Math.max(0, (img.offsetWidth * lbScale - stage.clientWidth * 0.85) * 0.5);
    const maxY = Math.max(0, (img.offsetHeight * lbScale - stage.clientHeight * 0.85) * 0.5);
    lbPanX = Math.max(-maxX, Math.min(maxX, lbPanX));
    lbPanY = Math.max(-maxY, Math.min(maxY, lbPanY));
}

function applyLightboxTransform(animated = false) {
    const img = document.getElementById('lightbox-img');
    const zoomBtn = document.getElementById('lightbox-zoom-btn');
    if (!img) return;
    clampLightboxPan();
    img.style.transition = animated ? 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    img.style.transform = `translate3d(${lbPanX.toFixed(1)}px, ${lbPanY.toFixed(1)}px, 0) scale(${lbScale.toFixed(3)})`;
    img.classList.toggle('is-zoomed', lbScale > 1.03);
    if (zoomBtn) {
        zoomBtn.textContent = lbScale > 1.03 ? `${lbScale.toFixed(1).replace(/\.0$/, '')}×` : '1×';
        zoomBtn.classList.toggle('active', lbScale > 1.03);
    }
}

function resetLightboxTransform(animated = false) {
    lbScale = 1;
    lbPanX = 0;
    lbPanY = 0;
    applyLightboxTransform(animated);
}

function toggleLightboxZoom() {
    if (lbScale > 1.05) {
        resetLightboxTransform(true);
    } else {
        lbScale = 2.1;
        lbPanX = 0;
        lbPanY = 0;
        applyLightboxTransform(true);
    }
}

function updateLightboxMetadata() {
    const plateEl = document.getElementById('lightbox-plate-id');
    const captionEl = document.getElementById('lightbox-caption');
    const metaEl = document.getElementById('lightbox-meta');
    const currentItem = currentPhotoList[activePhotoIndex];
    const currNum = String(activePhotoIndex + 1).padStart(2, '0');
    const totalNum = String(currentPhotoList.length).padStart(2, '0');

    if (plateEl) {
        plateEl.textContent = currentLang === 'zh'
            ? `圖錄 ${currNum} / ${totalNum}`
            : `PLATE ${currNum} / ${totalNum}`;
    }
    if (captionEl) {
        captionEl.textContent = currentItem
            ? (currentLang === 'zh' ? (currentItem.captionZh || '太海影像檔案館') : (currentItem.captionEn || 'TAIHAI ARCHIVE'))
            : (currentLang === 'zh' ? '太海影像檔案館' : 'TAIHAI ARCHIVE');
    }
    if (metaEl) {
        const note = currentItem
            ? (currentLang === 'zh' ? (currentItem.metaZh || currentItem.meta || '') : (currentItem.metaEn || currentItem.meta || ''))
            : '';
        metaEl.textContent = note.trim();
    }
    const shareUrlEl = document.getElementById('share-sheet-url');
    if (shareUrlEl) {
        shareUrlEl.textContent = buildPlateShareUrl(currentViewTarget, activePhotoIndex + 1);
    }
}

function setShareSheetState(open) {
    const sheet = document.getElementById('share-sheet');
    const backdrop = document.getElementById('share-sheet-backdrop');
    if (!sheet || !backdrop) return;
    if (open) {
        const urlEl = document.getElementById('share-sheet-url');
        if (urlEl) urlEl.textContent = buildPlateShareUrl(currentViewTarget, activePhotoIndex + 1);
    }
    sheet.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    sheet.setAttribute('aria-hidden', String(!open));
    backdrop.setAttribute('aria-hidden', String(!open));
}

function openLightbox(src, opts = {}) {
    const pushHistory = opts.pushHistory !== false;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    setShareSheetState(false);
    resetLightboxTransform(false);
    lightboxImg.src = src;
    updateLightboxMetadata();
    lightbox.classList.add('show');
    gsap.set(lightboxImg, { opacity: 1 });
    lenis.stop();

    if (pushHistory) {
        syncUrlState(currentViewTarget, activePhotoIndex + 1, false);
    }
}

function changePhoto(direction) {
    if (!currentPhotoList.length) return;
    setShareSheetState(false);
    resetLightboxTransform(false);
    activePhotoIndex = (activePhotoIndex + direction + currentPhotoList.length) % currentPhotoList.length;
    const newPhoto = currentPhotoList[activePhotoIndex];
    const lightboxImg = document.getElementById('lightbox-img');
    updateLightboxMetadata();
    syncUrlState(currentViewTarget, activePhotoIndex + 1, true);

    gsap.to(lightboxImg, {
        opacity: 0,
        duration: 0.14,
        onComplete: () => {
            lightboxImg.src = newPhoto.src;
            gsap.to(lightboxImg, { opacity: 1, duration: 0.26, ease: 'power2.out' });
        }
    });
}

function closeLightbox(fromPopstate = false) {
    setShareSheetState(false);
    resetLightboxTransform(false);
    const lb = document.getElementById('lightbox');
    const wasOpen = lb?.classList.contains('show');
    lb?.classList.remove('show');
    if (!document.body.classList.contains('moment-mode') &&
        !document.getElementById('inquiry-drawer')?.classList.contains('open')) {
        lenis.start();
    }
    if (wasOpen && !fromPopstate) {
        syncUrlState(currentViewTarget, null, true);
    }
}

// 繪製 1080×1920 精品展覽風 IG Story 分享卡（含 TAIHAI 品牌落款與 @handle）
async function generateAndShareStoryCard() {
    const currentItem = currentPhotoList[activePhotoIndex];
    const lbImg = document.getElementById('lightbox-img');
    const btn = document.getElementById('share-story-card-btn');
    if (!currentItem || !lbImg) return;

    const shareUrl = buildPlateShareUrl(currentViewTarget, activePhotoIndex + 1);
    const caption = currentLang === 'zh'
        ? (currentItem.captionZh || currentItem.captionEn || 'TAIHAI ARCHIVE')
        : (currentItem.captionEn || currentItem.captionZh || 'TAIHAI ARCHIVE');
    const meta = (currentLang === 'zh'
        ? (currentItem.metaZh || currentItem.metaEn || '')
        : (currentItem.metaEn || currentItem.metaZh || '')).trim();
    const igHandle = siteData.about.instagramHandle || '@sun_of_beach_photography';

    if (btn) btn.disabled = true;
    showSiteToast(i18nDict[currentLang].generatingStory, 4000);

    try {
        const img = await new Promise((resolve, reject) => {
            const im = new Image();
            im.crossOrigin = 'anonymous';
            im.onload = () => resolve(im);
            im.onerror = reject;
            im.src = lbImg.src;
        });

        const W = 1080, H = 1920;
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        // 1. 深炭黑暗房漸層背景
        const grad = ctx.createRadialGradient(W * 0.5, H * 0.42, 80, W * 0.5, H * 0.5, H * 0.72);
        grad.addColorStop(0, '#191b22');
        grad.addColorStop(0.6, '#101216');
        grad.addColorStop(1, '#08090c');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // 2. 極細暖金畫框邊線
        ctx.strokeStyle = 'rgba(212, 175, 99, 0.24)';
        ctx.lineWidth = 2;
        ctx.strokeRect(48, 48, W - 96, H - 96);

        // 3. 頂部品牌標頭
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f5f0e1';
        ctx.font = '500 34px "Playfair Display", Georgia, serif';
        ctx.fillText('T A I H A I', W / 2, 165);

        ctx.fillStyle = 'rgba(212, 175, 99, 0.88)';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('ARCHIVE  ·  MANUAL FOCUS', W / 2, 208);

        // 4. 中央作品（保持原始比例＋柔影）
        const boxX = 96, boxY = 275, boxW = W - 192, boxH = 1140;
        const imgRatio = (img.naturalWidth || 4) / (img.naturalHeight || 5);
        let drawW = boxW;
        let drawH = drawW / imgRatio;
        if (drawH > boxH) {
            drawH = boxH;
            drawW = drawH * imgRatio;
        }
        const drawX = (W - drawW) / 2;
        const drawY = boxY + (boxH - drawH) / 2;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
        ctx.shadowBlur = 46;
        ctx.shadowOffsetY = 20;
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();

        // 細邊框
        ctx.strokeStyle = 'rgba(245, 240, 225, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(drawX, drawY, drawW, drawH);

        // 5. 作品圖說與 EXIF
        const captionY = drawY + drawH + 74;
        ctx.fillStyle = '#f5f0e1';
        ctx.font = '500 26px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
        ctx.fillText(caption.slice(0, 42), W / 2, Math.min(captionY, 1560));

        if (meta) {
            ctx.fillStyle = 'rgba(212, 175, 99, 0.85)';
            ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(meta.slice(0, 56), W / 2, Math.min(captionY + 42, 1604));
        }

        // 6. 底部品牌引流落款（@handle + 網址）
        ctx.strokeStyle = 'rgba(245, 240, 225, 0.16)';
        ctx.beginPath();
        ctx.moveTo(W / 2 - 54, 1705);
        ctx.lineTo(W / 2 + 54, 1705);
        ctx.stroke();

        ctx.fillStyle = '#d4af63';
        ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(igHandle, W / 2, 1762);

        ctx.fillStyle = 'rgba(245, 240, 225, 0.5)';
        ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
        const cleanDomain = shareUrl.replace(/^https?:\/\//i, '').slice(0, 58);
        ctx.fillText(cleanDomain, W / 2, 1802);

        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 0.94));
        if (!blob) throw new Error('Canvas export blocked');

        const plateNum = String(activePhotoIndex + 1).padStart(2, '0');
        const fileName = `TAIHAI-${currentViewTarget}-${plateNum}-story.png`;
        const file = new File([blob], fileName, { type: 'image/png' });

        await copyTextToClipboard(shareUrl);

        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                files: [file],
                title: `TAIHAI · ${caption}`,
                text: `${caption} — ${igHandle}\n${shareUrl}`
            });
            setShareSheetState(false);
        } else {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
            setShareSheetState(false);
            showSiteToast(i18nDict[currentLang].storySaved, 3800);
        }
    } catch (err) {
        if (err && err.name === 'AbortError') return;
        await copyTextToClipboard(shareUrl);
        setShareSheetState(false);
        showSiteToast(i18nDict[currentLang].storyFallback, 3400);
    } finally {
        if (btn) btn.disabled = false;
    }
}

function initLightboxGestures() {
    const lbEl = document.getElementById('lightbox');
    const lbStage = document.getElementById('lightbox-stage');
    const lbImg = document.getElementById('lightbox-img');
    const zoomBtn = document.getElementById('lightbox-zoom-btn');
    const shareBtn = document.getElementById('lightbox-share-btn');
    const shareClose = document.getElementById('share-sheet-close');
    const shareBackdrop = document.getElementById('share-sheet-backdrop');
    const shareCopyBtn = document.getElementById('share-copy-link-btn');
    const shareStoryBtn = document.getElementById('share-story-card-btn');
    if (!lbEl || !lbStage || !lbImg) return;

    zoomBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLightboxZoom();
    });

    shareBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        setShareSheetState(true);
    });
    shareClose?.addEventListener('click', (e) => {
        e.stopPropagation();
        setShareSheetState(false);
    });
    shareBackdrop?.addEventListener('click', (e) => {
        e.stopPropagation();
        setShareSheetState(false);
    });
    shareCopyBtn?.addEventListener('click', async (e) => {
        e.stopPropagation();
        const url = buildPlateShareUrl(currentViewTarget, activePhotoIndex + 1);
        await copyTextToClipboard(url);
        setShareSheetState(false);
        showSiteToast(i18nDict[currentLang].copiedPlateLink, 3400);
    });
    shareStoryBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        generateAndShareStoryCard();
    });

    lbImg.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        toggleLightboxZoom();
    });

    let mousePanning = false;
    let panStartX = 0, panStartY = 0, panInitX = 0, panInitY = 0;

    lbImg.addEventListener('mousedown', (e) => {
        if (lbScale <= 1.03) return;
        e.preventDefault();
        mousePanning = true;
        lbJustPanned = false;
        panStartX = e.clientX;
        panStartY = e.clientY;
        panInitX = lbPanX;
        panInitY = lbPanY;
        lbImg.classList.add('is-panning');
    });

    window.addEventListener('mousemove', (e) => {
        if (!mousePanning) return;
        const dx = e.clientX - panStartX;
        const dy = e.clientY - panStartY;
        if (Math.hypot(dx, dy) > 4) lbJustPanned = true;
        lbPanX = panInitX + dx;
        lbPanY = panInitY + dy;
        applyLightboxTransform(false);
    });

    window.addEventListener('mouseup', () => {
        if (!mousePanning) return;
        mousePanning = false;
        lbImg.classList.remove('is-panning');
        setTimeout(() => { lbJustPanned = false; }, 60);
    });

    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let wasPinching = false;
    let touchStartX = 0, touchStartY = 0;
    let touchInitPanX = 0, touchInitPanY = 0;
    let isTouchSwipingDown = false;
    let lastTapTime = 0;

    lbStage.addEventListener('touchstart', (e) => {
        if (!lbEl.classList.contains('show')) return;
        if (e.touches.length === 2) {
            pinchStartDist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            pinchStartScale = lbScale;
            wasPinching = true;
            isTouchSwipingDown = false;
        } else if (e.touches.length === 1) {
            const now = Date.now();
            if (now - lastTapTime < 280) {
                toggleLightboxZoom();
                lastTapTime = 0;
                return;
            }
            lastTapTime = now;
            wasPinching = false;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            touchInitPanX = lbPanX;
            touchInitPanY = lbPanY;
            isTouchSwipingDown = false;
        }
    }, { passive: true });

    lbStage.addEventListener('touchmove', (e) => {
        if (!lbEl.classList.contains('show')) return;
        if (e.touches.length === 2 && pinchStartDist > 0) {
            e.preventDefault();
            const dist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            lbScale = Math.max(1, Math.min(3.2, pinchStartScale * (dist / pinchStartDist)));
            applyLightboxTransform(false);
        } else if (e.touches.length === 1 && !wasPinching) {
            const dx = e.touches[0].clientX - touchStartX;
            const dy = e.touches[0].clientY - touchStartY;
            if (lbScale > 1.03) {
                e.preventDefault();
                lbPanX = touchInitPanX + dx;
                lbPanY = touchInitPanY + dy;
                applyLightboxTransform(false);
            } else if (dy > 16 && dy > Math.abs(dx) * 1.15) {
                isTouchSwipingDown = true;
                lbImg.style.transition = 'none';
                lbImg.style.transform = `translate3d(0, ${Math.min(180, dy * 0.65).toFixed(1)}px, 0) scale(${Math.max(0.88, 1 - dy / 1000).toFixed(3)})`;
            }
        }
    }, { passive: false });

    lbStage.addEventListener('touchend', (e) => {
        if (!lbEl.classList.contains('show')) return;
        if (e.touches.length < 2) {
            pinchStartDist = 0;
            if (e.touches.length === 1 && wasPinching) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                touchInitPanX = lbPanX;
                touchInitPanY = lbPanY;
                return;
            }
        }
        if (e.changedTouches.length === 1 && e.touches.length === 0) {
            if (wasPinching) {
                wasPinching = false;
                if (lbScale < 1.05) resetLightboxTransform(true);
                return;
            }
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;

            if (lbScale <= 1.03) {
                if (isTouchSwipingDown && dy > 85) {
                    isTouchSwipingDown = false;
                    closeLightbox();
                    return;
                }
                if (isTouchSwipingDown) {
                    isTouchSwipingDown = false;
                    resetLightboxTransform(true);
                    return;
                }
                if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
                    changePhoto(dx < 0 ? 1 : -1);
                }
            }
        }
    }, { passive: true });

    lbEl.addEventListener('click', (e) => {
        if (lbJustPanned) return;
        if (e.target !== lbImg &&
            !e.target.closest('#lightbox-prev') &&
            !e.target.closest('#lightbox-next') &&
            !e.target.closest('#lightbox-zoom-btn') &&
            !e.target.closest('#lightbox-share-btn') &&
            !e.target.closest('#share-sheet') &&
            !e.target.closest('#share-sheet-backdrop')) {
            closeLightbox();
        }
    });
}

// ==========================================
// 商業／合作洽談引導抽屜（Inquiry Drawer）
// ==========================================
function setInquiryDrawerState(open) {
    const drawer = document.getElementById('inquiry-drawer');
    const backdrop = document.getElementById('inquiry-backdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    backdrop.setAttribute('aria-hidden', String(!open));

    if (open) {
        lenis.stop();
    } else if (!document.body.classList.contains('moment-mode') &&
               !document.getElementById('lightbox')?.classList.contains('show')) {
        lenis.start();
    }
}

function buildInquirySummary() {
    const chips = Array.from(document.querySelectorAll('#inquiry-type-chips .inquiry-chip.active'));
    const types = chips.map(c => currentLang === 'zh' ? c.getAttribute('data-val-zh') : c.getAttribute('data-val-en'));
    const name = document.getElementById('inq-name')?.value.trim() || '-';
    const contact = document.getElementById('inq-contact')?.value.trim() || '-';
    const schedule = document.getElementById('inq-schedule')?.value.trim() || '-';
    const budget = document.getElementById('inq-budget')?.value || '-';
    const notes = document.getElementById('inq-notes')?.value.trim() || '-';

    const subject = currentLang === 'zh'
        ? `[TAIHAI 合作洽談] ${types.join(' / ') || '攝影專案'} — ${name}`
        : `[TAIHAI Inquiry] ${types.join(' / ') || 'Photography Commission'} — ${name}`;

    const body = currentLang === 'zh'
        ? `您好 Sean，\n\n以下是我的合作／拍攝洽談資訊：\n• 合作類型：${types.join('、') || '尚待討論'}\n• 姓名／品牌：${name}\n• 聯絡方式：${contact}\n• 預計檔期與地點：${schedule}\n• 預算區間：${budget}\n• 專案簡述：\n${notes}\n`
        : `Hi Sean,\n\nHere are the details for a photography inquiry:\n• Project Type: ${types.join(', ') || 'Custom'}\n• Name / Brand: ${name}\n• Contact: ${contact}\n• Timing & Location: ${schedule}\n• Estimated Budget: ${budget}\n• Project Notes:\n${notes}\n`;

    return { subject, body };
}

function initInquiryDrawer() {
    const openBtn = document.getElementById('open-inquiry-btn');
    const closeBtn = document.getElementById('inquiry-close-btn');
    const backdrop = document.getElementById('inquiry-backdrop');
    const form = document.getElementById('inquiry-form');
    const copyBtn = document.getElementById('inq-copy-brief');

    openBtn?.addEventListener('click', () => setInquiryDrawerState(true));
    closeBtn?.addEventListener('click', () => setInquiryDrawerState(false));
    backdrop?.addEventListener('click', () => setInquiryDrawerState(false));

    document.querySelectorAll('#inquiry-type-chips .inquiry-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
        });
    });

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const { subject, body } = buildInquirySummary();
        const email = siteData.about.email || 'seanmendes9066@gmail.com';
        const mailtoUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showSiteToast(i18nDict[currentLang].openingMail);
        window.location.href = mailtoUrl;
    });

    copyBtn?.addEventListener('click', async () => {
        const { subject, body } = buildInquirySummary();
        const fullText = `${subject}\n\n${body}`;
        await copyTextToClipboard(fullText);
        showSiteToast(i18nDict[currentLang].copiedBrief, 3000);
    });
}

// ==========================================
// 視圖切換、跨頁流體暗房轉場與抽屜選單
// ==========================================
function setDrawerState(open) {
    const drawer = document.getElementById('mobile-drawer');
    const btn = document.getElementById('hamburger-btn');
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (btn) btn.setAttribute('aria-expanded', String(open));
    if (open) {
        lenis.stop();
    } else if (!document.body.classList.contains('moment-mode') &&
               !document.getElementById('inquiry-drawer')?.classList.contains('open')) {
        lenis.start();
    }
}

let viewTransitionTimer = null;
let viewTransitionOutTimer = null;

function applyViewSwitch(target, pushHistory = true) {
    currentViewTarget = target;
    const cover = document.getElementById('cover-hero');
    const seriesHero = document.getElementById('series-hero');
    const frontpage = document.getElementById('frontpage');
    const momentStage = document.getElementById('moment-stage');

    document.querySelectorAll('.filter-btn, .drawer-link').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-target') === target);
    });

    if (pushHistory) {
        syncUrlState(target, null, false);
    }

    if (target === 'moment') {
        document.body.classList.remove('category-view');
        document.body.classList.add('moment-mode');
        if (cover) cover.classList.add('hide');
        if (seriesHero) seriesHero.classList.add('hide');
        if (frontpage) frontpage.classList.add('hide');
        if (momentStage) momentStage.classList.remove('hide');
        lenis.stop();
        initMomentStream();
    } else if (target === 'all') {
        document.body.classList.remove('category-view', 'moment-mode');
        if (momentStage) momentStage.classList.add('hide');
        if (seriesHero) seriesHero.classList.add('hide');
        if (cover) cover.classList.remove('hide');
        if (frontpage) frontpage.classList.remove('hide');
        lenis.start();
        renderPhotos(getFeaturedSourceList(), true);
    } else {
        document.body.classList.remove('moment-mode');
        document.body.classList.add('category-view');
        if (momentStage) momentStage.classList.add('hide');
        if (cover) cover.classList.add('hide');
        if (frontpage) frontpage.classList.add('hide');
        if (seriesHero) seriesHero.classList.remove('hide');
        updateSeriesHeroContent();
        lenis.start();
        renderPhotos(buildCategorySourceList(target), false);
    }

    updateHeaderAppearance();
}

function switchView(target, opts = {}) {
    const safeTarget = VALID_VIEWS.has(target) ? target : 'all';
    const pushHistory = opts.pushHistory !== false;
    const animate = opts.animate !== false;
    const veil = document.getElementById('page-transition-veil');

    clearTimeout(viewTransitionTimer);
    clearTimeout(viewTransitionOutTimer);

    if (!animate || !veil) {
        if (veil) veil.classList.remove('active');
        applyViewSwitch(safeTarget, pushHistory);
        return;
    }

    veil.classList.add('active');
    viewTransitionTimer = setTimeout(() => {
        applyViewSwitch(safeTarget, pushHistory);
        viewTransitionOutTimer = setTimeout(() => {
            veil.classList.remove('active');
        }, 70);
    }, 180);
}

// ==========================================
// 方案 C：純點擊黑金像素爆散 ＋ 相機光圈收縮波紋（自休眠 0% 閒置耗電）
// ==========================================
function initClickPixelEffects() {
    const canvas = document.getElementById('click-fx-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = [];
    const ripples = [];
    let rafId = null;

    const paletteDarkBg = ['#d4af63', '#e3c17a', '#f5f0e1', '#b89246'];
    const paletteLightBg = ['#d4af63', '#111215', '#b89246', '#3a3630'];

    function pickPalette() {
        const isDarkSurface =
            document.body.classList.contains('moment-mode') ||
            document.getElementById('lightbox')?.classList.contains('show') ||
            document.getElementById('mobile-drawer')?.classList.contains('open') ||
            document.getElementById('inquiry-drawer')?.classList.contains('open') ||
            document.getElementById('main-header')?.classList.contains('on-cover');
        return isDarkSurface ? paletteDarkBg : paletteLightBg;
    }

    function spawnClickEffect(x, y) {
        // 燈箱放大檢視細節時自動暫停特效，保持賞圖純淨
        if (lbScale > 1.03) return;

        const colors = pickPalette();
        const count = 10;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
            const speed = 1.4 + Math.random() * 3.4;
            particles.push({
                x: x + (Math.random() - 0.5) * 4,
                y: y + (Math.random() - 0.5) * 4,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 0.35,
                size: 2.5 + Math.random() * 2.5,
                color: colors[i % colors.length],
                alpha: 0.92,
                decay: 0.026 + Math.random() * 0.016
            });
        }

        ripples.push({
            x,
            y,
            r: 5,
            maxR: 32,
            alpha: 0.65,
            color: colors[0]
        });

        if (!rafId) {
            rafId = requestAnimationFrame(tick);
        }
    }

    function tick() {
        ctx.clearRect(0, 0, vw, vh);

        // 相機光圈細環
        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += (rp.maxR - rp.r) * 0.19;
            rp.alpha -= 0.036;
            if (rp.alpha <= 0.01) {
                ripples.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = rp.alpha;
            ctx.strokeStyle = rp.color;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.stroke();

            // 四個微細對焦刻度
            const tickLen = 3.5;
            ctx.beginPath();
            ctx.moveTo(rp.x - rp.r - tickLen, rp.y); ctx.lineTo(rp.x - rp.r + 2, rp.y);
            ctx.moveTo(rp.x + rp.r - 2, rp.y); ctx.lineTo(rp.x + rp.r + tickLen, rp.y);
            ctx.moveTo(rp.x, rp.y - rp.r - tickLen); ctx.lineTo(rp.x, rp.y - rp.r + 2);
            ctx.moveTo(rp.x, rp.y + rp.r - 2); ctx.lineTo(rp.x, rp.y + rp.r + tickLen);
            ctx.stroke();
            ctx.restore();
        }

        // 黑金像素方塊碎片
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.92;
            p.vy = p.vy * 0.92 + 0.05;
            p.alpha -= p.decay;
            if (p.alpha <= 0.01) {
                particles.splice(i, 1);
                continue;
            }
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.fillRect(Math.round(p.x - p.size / 2), Math.round(p.y - p.size / 2), p.size, p.size);
        }
        ctx.globalAlpha = 1;

        if (particles.length > 0 || ripples.length > 0) {
            rafId = requestAnimationFrame(tick);
        } else {
            ctx.clearRect(0, 0, vw, vh);
            rafId = null;
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (e.button && e.button !== 0) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        spawnClickEffect(e.clientX, e.clientY);
    }, { passive: true });
}

// ==========================================
// 動畫初始化
// ==========================================
function initScrollAnimations() {
    gsap.fromTo('.cover-main-logo', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, ease: 'power3.out', delay: 0.35 });

    gsap.utils.toArray('.editorial-hero').forEach(section => {
        const img = section.querySelector('.hero-left-image');
        const titles = section.querySelectorAll('.gsap-hero-title');
        const proses = section.querySelectorAll('.gsap-hero-prose');
        const subtitles = section.querySelectorAll('.gsap-hero-subtitle');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top 82%',
                once: true,
                onEnter: () => { section.dataset.revealed = '1'; }
            }
        });

        tl.fromTo(img, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out' })
          .fromTo(titles, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, '-=0.75')
          .fromTo(proses, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75, ease: 'power2.out' }, '-=0.65')
          .fromTo(subtitles, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, ease: 'power2.out' }, '-=0.5');
    });

    const aboutSection = document.getElementById('about');
    const aboutTrigger = document.querySelector('#about .about-text');
    const aboutTexts = document.querySelectorAll('#about .main-text');
    if (!aboutTrigger || !aboutTexts.length) return;

    const cjkRegex = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/;
    aboutTexts.forEach(p => {
        const text = p.textContent || '';
        const tokens = text.split(/(\s+)/);
        let html = '';
        tokens.forEach(token => {
            if (!token.trim()) {
                html += token;
            } else if (cjkRegex.test(token)) {
                token.split('').forEach(c => { html += `<span class="ink-char">${c}</span>`; });
            } else {
                html += '<span style="display:inline-block;">';
                token.split('').forEach(c => { html += `<span class="ink-char">${c}</span>`; });
                html += '</span>';
            }
        });
        p.innerHTML = html;

        gsap.to(p.querySelectorAll('.ink-char'), {
            scrollTrigger: {
                trigger: aboutTrigger,
                start: 'top 92%',
                once: true,
                onEnter: () => { if (aboutSection) aboutSection.dataset.revealed = '1'; }
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.01,
            ease: 'power2.out'
        });
    });
}

function processCoverLogo() {
    const logoImg = document.querySelector('.cover-main-logo');
    if (!logoImg) return;

    const convert = () => {
        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = logoImg.naturalWidth;
            canvas.height = logoImg.naturalHeight;
            ctx.drawImage(logoImg, 0, 0);

            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const d = imgData.data;
            for (let i = 0; i < d.length; i += 4) {
                const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
                d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
                if (lum > 215) d[i + 3] = 0;
                else if (lum < 90) d[i + 3] = 255;
                else d[i + 3] = Math.round(((215 - lum) / 125) * 255);
            }
            ctx.putImageData(imgData, 0, 0);
            logoImg.src = canvas.toDataURL('image/png');
        } catch (e) {}
    };

    if (logoImg.complete && logoImg.naturalWidth > 0) convert();
    else logoImg.addEventListener('load', convert, { once: true });
}

function initPreloader() {
    const preloader = document.getElementById('film-preloader');
    const bar = document.getElementById('preloader-bar');
    const counter = document.getElementById('preloader-counter');
    if (!preloader) return;

    let seen = false;
    try { seen = sessionStorage.getItem('taihai_intro_seen') === '1'; } catch (e) {}
    if (seen) {
        preloader.remove();
        return;
    }

    try { sessionStorage.setItem('taihai_intro_seen', '1'); } catch (e) {}
    const progress = { val: 0 };
    gsap.to(progress, {
        val: 100,
        duration: 1.05,
        ease: 'power2.inOut',
        onUpdate: () => {
            const pct = Math.round(progress.val);
            if (counter) counter.textContent = pct < 10 ? `0${pct}%` : `${pct}%`;
            if (bar) bar.style.width = `${pct}%`;
        },
        onComplete: () => {
            gsap.to(preloader, {
                yPercent: -100,
                duration: 0.65,
                ease: 'power4.inOut',
                onComplete: () => preloader.remove()
            });
        }
    });
}

// ==========================================
// 啟動主程式
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    initPreloader();
    processCoverLogo();

    await loadAllSiteData();
    hydrateSiteFromData();
    initOceanWaveShader();
    initScrollAnimations();
    initInquiryDrawer();
    initLightboxGestures();
    initClickPixelEffects();

    // 語言初始化與物理撥動滑塊
    let savedLang = 'en';
    try { savedLang = localStorage.getItem('taihai_lang') || 'en'; } catch (e) {}
    setLanguage(savedLang, false);
    initSwipeableLangToggle();

    const handleNavClick = (el) => {
        const action = el.getAttribute('data-action');
        const target = el.getAttribute('data-target');
        setDrawerState(false);

        if (action === 'inquiry') {
            setInquiryDrawerState(true);
            return;
        }
        if (action === 'about') {
            if (document.body.classList.contains('moment-mode')) {
                switchView('all', { pushHistory: true, animate: true });
                setTimeout(() => lenis.scrollTo('#about', { offset: -64 }), 280);
            } else {
                lenis.scrollTo('#about', { offset: -64 });
            }
            return;
        }
        if (target) {
            if (target === currentViewTarget && !document.getElementById('lightbox')?.classList.contains('show')) {
                lenis.scrollTo(0);
            } else {
                switchView(target, { pushHistory: true, animate: true });
            }
        }
    };

    document.querySelectorAll('.filter-btn, .drawer-link').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            handleNavClick(btn);
        });
    });

    // 左上角 Logo：單點回首頁；連點 Cyclops 圖示 3 下觸發像素崩解特效並開新分頁進後台
    let cyclopsTapCount = 0;
    let cyclopsTapTimer = null;
    let isCyclopsDisintegrating = false;

    function openAdminInNewTab() {
        const adminUrl = new URL('./admin/index.html', window.location.href).href;
        const win = window.open(adminUrl, 'taihai_studio_admin');
        if (win) {
            try { win.focus(); } catch (err) {}
            return true;
        }
        const fallback = document.createElement('button');
        fallback.type = 'button';
        fallback.textContent = '開啟 TAIHAI STUDIO 後台 ↗';
        Object.assign(fallback.style, {
            position: 'fixed', top: '76px', left: '24px', zIndex: '99999',
            background: '#111215', color: '#d4af63', border: '1px solid #d4af63',
            borderRadius: '999px', padding: '10px 18px', fontSize: '0.78rem',
            fontWeight: '600', letterSpacing: '0.12em', cursor: 'pointer',
            boxShadow: '0 12px 32px rgba(0,0,0,0.55)'
        });
        fallback.addEventListener('click', () => {
            window.open(adminUrl, 'taihai_studio_admin');
            fallback.remove();
        });
        document.body.appendChild(fallback);
        setTimeout(() => fallback.remove(), 6000);
        return false;
    }

    function playCyclopsPixelDisintegration(iconEl, onPeak) {
        if (isCyclopsDisintegrating) return;
        isCyclopsDisintegrating = true;

        const rect = iconEl.getBoundingClientRect();
        const originX = rect.left + rect.width / 2;
        const originY = rect.top + rect.height / 2;

        const canvas = document.createElement('canvas');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        Object.assign(canvas.style, {
            position: 'fixed', inset: '0', width: '100vw', height: '100vh',
            zIndex: '99999', pointerEvents: 'none', transition: 'opacity 0.35s ease'
        });
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        const particles = [];
        let sampledIcon = false;
        try {
            const sampleSize = 36;
            const off = document.createElement('canvas');
            off.width = sampleSize;
            off.height = sampleSize;
            const octx = off.getContext('2d');
            octx.drawImage(iconEl, 0, 0, sampleSize, sampleSize);
            const data = octx.getImageData(0, 0, sampleSize, sampleSize).data;
            const step = 2;
            const cellW = rect.width / sampleSize;
            const cellH = rect.height / sampleSize;

            for (let py = 0; py < sampleSize; py += step) {
                for (let px = 0; px < sampleSize; px += step) {
                    const i = (py * sampleSize + px) * 4;
                    if (data[i + 3] < 40) continue;
                    const angle = Math.atan2(py - sampleSize / 2, px - sampleSize / 2) + (Math.random() - 0.5) * 1.1;
                    const speed = 1.6 + Math.random() * 7.5;
                    particles.push({
                        x: rect.left + px * cellW,
                        y: rect.top + py * cellH,
                        vx: Math.cos(angle) * speed + Math.random() * 3.2,
                        vy: Math.sin(angle) * speed - Math.random() * 1.6,
                        size: Math.max(2.5, cellW * step * (0.9 + Math.random() * 0.5)),
                        color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
                        alpha: 1,
                        decay: 0.015 + Math.random() * 0.018,
                        delay: Math.random() * 80
                    });
                }
            }
            sampledIcon = particles.length > 0;
        } catch (err) {
            sampledIcon = false;
        }

        if (!sampledIcon) {
            const fallbackPalette = ['#d4af63', '#f5f0e1', '#b89246', '#1b1e25', '#0b0c0e'];
            for (let k = 0; k < 220; k++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 1.8 + Math.random() * 8;
                particles.push({
                    x: rect.left + Math.random() * rect.width,
                    y: rect.top + Math.random() * rect.height,
                    vx: Math.cos(angle) * speed + Math.random() * 2.5,
                    vy: Math.sin(angle) * speed - Math.random() * 1.5,
                    size: 2.5 + Math.random() * 4,
                    color: fallbackPalette[k % fallbackPalette.length],
                    alpha: 1,
                    decay: 0.016 + Math.random() * 0.018,
                    delay: Math.random() * 70
                });
            }
        }

        const wavePalette = ['#d4af63', '#e3c17a', '#f5f0e1', '#14161b', '#0b0c0e'];
        for (let w = 0; w < 180; w++) {
            const angle = Math.random() * Math.PI * 0.65 - 0.15;
            const speed = 5 + Math.random() * 18;
            particles.push({
                x: originX + (Math.random() - 0.5) * rect.width,
                y: originY + (Math.random() - 0.5) * rect.height,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 3 + Math.random() * 7,
                color: wavePalette[w % wavePalette.length],
                alpha: 0.85,
                decay: 0.014 + Math.random() * 0.02,
                delay: 30 + Math.random() * 140
            });
        }

        iconEl.style.transition = 'opacity 0.12s ease';
        iconEl.style.opacity = '0';

        const startTime = performance.now();
        const peakMs = 600;
        let peakFired = false;

        function tick(now) {
            const elapsed = now - startTime;
            ctx.clearRect(0, 0, vw, vh);

            const veilProgress = Math.min(1, elapsed / peakMs);
            const veilAlpha = elapsed < peakMs
                ? Math.sin(veilProgress * Math.PI * 0.5) * 0.38
                : Math.max(0, 0.38 * (1 - (elapsed - peakMs) / 320));
            if (veilAlpha > 0.005) {
                ctx.fillStyle = `rgba(9, 10, 12, ${veilAlpha.toFixed(3)})`;
                ctx.fillRect(0, 0, vw, vh);
            }

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (elapsed < p.delay) {
                    ctx.fillStyle = p.color;
                    ctx.globalAlpha = p.alpha;
                    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
                    continue;
                }
                p.x += p.vx;
                p.y += p.vy;
                p.vx *= 0.982;
                p.vy = p.vy * 0.982 + 0.08;
                p.alpha = Math.max(0, p.alpha - p.decay);

                if (p.alpha > 0.01) {
                    ctx.fillStyle = p.color;
                    ctx.globalAlpha = p.alpha;
                    ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
                }
            }
            ctx.globalAlpha = 1;

            if (!peakFired && elapsed >= peakMs) {
                peakFired = true;
                if (onPeak) onPeak();
            }

            if (elapsed < peakMs + 340) {
                requestAnimationFrame(tick);
            } else {
                canvas.style.opacity = '0';
                setTimeout(() => {
                    canvas.remove();
                    iconEl.style.opacity = '';
                    isCyclopsDisintegrating = false;
                }, 360);
            }
        }

        requestAnimationFrame(tick);
    }

    document.getElementById('logo-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        setDrawerState(false);

        const clickedIcon = e.target.closest('.header-icon');
        if (clickedIcon) {
            cyclopsTapCount++;
            clearTimeout(cyclopsTapTimer);

            if (cyclopsTapCount >= 3) {
                cyclopsTapCount = 0;
                playCyclopsPixelDisintegration(clickedIcon, () => {
                    openAdminInNewTab();
                });
                return;
            }
            cyclopsTapTimer = setTimeout(() => { cyclopsTapCount = 0; }, 900);
        }

        if (currentViewTarget !== 'all') {
            switchView('all', { pushHistory: true, animate: true });
        } else if (window.scrollY > 12) {
            lenis.scrollTo(0);
        }
    });

    document.getElementById('hamburger-btn')?.addEventListener('click', () => setDrawerState(true));
    document.getElementById('drawer-close')?.addEventListener('click', () => setDrawerState(false));

    document.querySelectorAll('[data-jump]').forEach(el => {
        el.addEventListener('click', () => {
            const target = el.getAttribute('data-jump');
            if (target === 'all') lenis.scrollTo('#frontpage', { offset: -64 });
            else switchView(target, { pushHistory: true, animate: true });
        });
    });

    document.getElementById('series-scroll-down')?.addEventListener('click', () => {
        lenis.scrollTo('#gallery-main', { offset: -64 });
    });

    document.getElementById('lightbox-prev')?.addEventListener('click', (e) => { e.stopPropagation(); changePhoto(-1); });
    document.getElementById('lightbox-next')?.addEventListener('click', (e) => { e.stopPropagation(); changePhoto(1); });

    // 瀏覽器返回／前進鍵（解決 IG 內建瀏覽器按返回直接踢出網站的痛點）
    window.addEventListener('popstate', () => {
        const route = parseRouteFromUrl();
        const lbOpen = document.getElementById('lightbox')?.classList.contains('show');

        if (document.getElementById('share-sheet')?.classList.contains('open')) {
            setShareSheetState(false);
        }

        if (route.view !== currentViewTarget) {
            if (lbOpen) closeLightbox(true);
            pendingDeepLinkPlate = route.plate;
            switchView(route.view, { pushHistory: false, animate: true });
            return;
        }

        if (!route.plate && lbOpen) {
            closeLightbox(true);
            return;
        }

        if (route.plate) {
            const pool = currentViewTarget === 'moment' ? momentPhotosCache : loadedGalleryItems;
            if (pool.length >= route.plate) {
                currentPhotoList = pool;
                activePhotoIndex = route.plate - 1;
                openLightbox(pool[activePhotoIndex].src, { pushHistory: false });
            } else {
                pendingDeepLinkPlate = route.plate;
                if (!isArchiveExhausted && currentViewTarget !== 'moment' && currentViewTarget !== 'all') {
                    loadMoreBatch(activeRenderSession, false);
                }
            }
        }
    });

    // 全站鍵盤快捷鍵（1~6 切分頁、L 切語系、I 開洽談單、燈箱縮放與翻頁）
    document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(e.target && e.target.isContentEditable);

        if (document.getElementById('share-sheet')?.classList.contains('open')) {
            if (e.key === 'Escape') setShareSheetState(false);
            return;
        }

        if (document.getElementById('lightbox')?.classList.contains('show')) {
            if (e.key === 'ArrowLeft') changePhoto(-1);
            else if (e.key === 'ArrowRight') changePhoto(1);
            else if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'z' || e.key === 'Z') toggleLightboxZoom();
            else if (e.key === '+' || e.key === '=') { lbScale = Math.min(3.2, lbScale + 0.45); applyLightboxTransform(true); }
            else if (e.key === '-' || e.key === '_') { lbScale = Math.max(1, lbScale - 0.45); applyLightboxTransform(true); }
            else if (e.key === '0') resetLightboxTransform(true);
            return;
        }

        if (document.getElementById('inquiry-drawer')?.classList.contains('open')) {
            if (e.key === 'Escape') setInquiryDrawerState(false);
            return;
        }

        if (e.key === 'Escape') {
            setDrawerState(false);
            return;
        }

        if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

        if (e.key === '1') switchView('all', { pushHistory: true, animate: true });
        else if (e.key === '2') switchView('moment', { pushHistory: true, animate: true });
        else if (e.key === '3') switchView('people', { pushHistory: true, animate: true });
        else if (e.key === '4') switchView('things', { pushHistory: true, animate: true });
        else if (e.key === '5') switchView('place', { pushHistory: true, animate: true });
        else if (e.key === '6') {
            if (document.body.classList.contains('moment-mode')) {
                switchView('all', { pushHistory: true, animate: true });
                setTimeout(() => lenis.scrollTo('#about', { offset: -64 }), 280);
            } else {
                lenis.scrollTo('#about', { offset: -64 });
            }
        } else if (e.key === 'l' || e.key === 'L') {
            setLanguage(currentLang === 'en' ? 'zh' : 'en', true);
        } else if (e.key === 'i' || e.key === 'I') {
            e.preventDefault();
            setInquiryDrawerState(true);
        }
    });

    // 依初始網址深度連結啟動（?view=people&plate=03 或預設首頁）
    const initialRoute = parseRouteFromUrl();
    pendingDeepLinkPlate = initialRoute.plate;
    syncUrlState(initialRoute.view, initialRoute.plate, true);
    switchView(initialRoute.view, { pushHistory: false, animate: false });
    if (initialRoute.scrollAbout) {
        setTimeout(() => lenis.scrollTo('#about', { offset: -64 }), 180);
    }
});

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dragstart', e => { if (e.target.tagName.toLowerCase() === 'img') e.preventDefault(); });
