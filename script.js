gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 【文稿與圖庫設定區】你可在這裡隨時調整實際照片張數、系列導言與單張圖說
// ==========================================
const ARCHIVE_COUNTS = {
    people: 30, // 改成你 images/people 資料夾的實際張數（載入速度會最快）
    things: 30, // 改成你 images/things 資料夾的實際張數
    place: 30   // 改成你 images/place 資料夾的實際張數
};

const SERIES_COPY = {
    people: {
        eyebrowEn: 'SERIES 01 · PORTRAITURE',
        eyebrowZh: '系列 01 · 人物肖像',
        titleEn: 'People',
        titleZh: '人物與凝視',
        descEn: 'A quiet study of presence, gesture, and the unhurried distance between lens and subject.',
        descZh: '記錄快門落下前那場安靜的對望，在手動對焦的緩慢裡留住人的真實溫度。'
    },
    things: {
        eyebrowEn: 'SERIES 02 · STILL LIFE',
        eyebrowZh: '系列 02 · 靜物與器物',
        titleEn: 'Things',
        titleZh: '靜物與光影',
        descEn: 'Everyday objects held in fading light—examining texture, stillness, and silent geometry.',
        descZh: '凝視日常器物在微光中的肌理與輪廓，捕捉時間停駐的片刻。'
    },
    place: {
        eyebrowEn: 'SERIES 03 · LANDSCAPE & TIDE',
        eyebrowZh: '系列 03 · 風景與潮汐',
        titleEn: 'Place',
        titleZh: '風景與海界',
        descEn: 'Where human structures dissolve into open water, coastal dusk, and shifting horizons.',
        descZh: '當人造的幾何線條消融於開闊海面，記錄暮色與潮汐之間的脆弱邊界。'
    }
};

// 單張作品自訂圖說範例（你可依檔名自行新增，未填寫則自動顯示圖錄編號）
const CUSTOM_CAPTIONS = {
    'people (3).jpg': { en: 'UNHURRIED GAZE · 35MM', zh: '不被催促的凝視 · 35MM' },
    'people (4).jpg': { en: 'QUIET PRESENCE', zh: '安靜的存在' },
    'place (2).JPG':  { en: 'STEEL & TIDE · DUSK', zh: '鋼鐵與潮汐 · 暮色' },
    'place (10).JPG': { en: 'COASTAL HORIZON', zh: '海岸地平線' },
    'things (1).JPG': { en: 'AFTERGLOW', zh: '餘暉微光' },
    'things (3).JPG': { en: 'STILLNESS & FORM', zh: '靜止與形體' }
};

// ==========================================
// 平滑捲動與基礎初始化
// ==========================================
const lenis = new Lenis({
    duration: 1.2,       
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    smoothWheel: true,   
    wheelMultiplier: 1,  
    smoothTouch: false,  
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

let resizeTimer;
const resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});
resizeObserver.observe(document.body);

// ==========================================
// 全站中英切換引擎 (EN / 繁中)
// ==========================================
let currentLang = 'en';
let currentViewTarget = 'all';
let currentGalleryLayout = 'editorial'; // 'editorial' | 'contact'

const i18nDict = {
    en: {
        loadMore: 'LOAD MORE PLATES',
        loading: 'LOADING ARCHIVE...',
        endOfArchive: (n) => `END OF SERIES · ${n} PLATES`,
        empty: 'No plates found.',
        tiltActive: 'TILT ON',
        catLabels: { people: 'PEOPLE', things: 'THINGS', place: 'PLACE' },
        sectionTitles: {
            all: 'SELECTED PLATES',
            people: 'PEOPLE · INDEX',
            things: 'THINGS · INDEX',
            place: 'PLACE · INDEX'
        }
    },
    zh: {
        loadMore: '載入更多作品',
        loading: '正在載入圖錄...',
        endOfArchive: (n) => `本系列共 ${n} 件作品`,
        empty: '尚未發現照片。',
        tiltActive: '體感開啟',
        catLabels: { people: '人物', things: '靜物', place: '風景' },
        sectionTitles: {
            all: '精選影像圖錄',
            people: '人物 · 影像圖錄',
            things: '靜物 · 影像圖錄',
            place: '風景 · 影像圖錄'
        }
    }
};

function updateSeriesIntroAndHeader() {
    const labelEl = document.getElementById('archive-section-label');
    const introBox = document.getElementById('series-intro');
    const modeSwitcher = document.getElementById('layout-mode-switcher');

    if (labelEl) {
        const key = i18nDict[currentLang].sectionTitles[currentViewTarget] ? currentViewTarget : 'all';
        labelEl.textContent = i18nDict[currentLang].sectionTitles[key];
    }

    const copy = SERIES_COPY[currentViewTarget];
    if (introBox && modeSwitcher) {
        if (copy) {
            introBox.classList.remove('hide');
            modeSwitcher.classList.remove('hide');
            document.getElementById('series-eyebrow').textContent = currentLang === 'zh' ? copy.eyebrowZh : copy.eyebrowEn;
            document.getElementById('series-title').textContent = currentLang === 'zh' ? copy.titleZh : copy.titleEn;
            document.getElementById('series-desc').textContent = currentLang === 'zh' ? copy.descZh : copy.descEn;
        } else {
            introBox.classList.add('hide');
            modeSwitcher.classList.add('hide');
        }
    }
}

function setLanguage(lang) {
    const targetLang = (lang === 'zh') ? 'zh' : 'en';
    currentLang = targetLang;

    document.documentElement.setAttribute('data-site-lang', targetLang);
    document.documentElement.setAttribute('lang', targetLang === 'zh' ? 'zh-Hant' : 'en');
    try {
        localStorage.setItem('taihai_lang', targetLang);
    } catch (e) {}

    document.querySelectorAll('.lang-btn[data-set-lang]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-set-lang') === targetLang);
    });

    updateSeriesIntroAndHeader();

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

    // 同步更新每張卡片下方的雙語圖說
    document.querySelectorAll('.gallery-item').forEach((card, idx) => {
        const item = loadedGalleryItems[idx];
        const capEl = card.querySelector('.gallery-item-caption');
        if (item && capEl) {
            capEl.textContent = targetLang === 'zh' ? item.shortZh : item.shortEn;
        }
    });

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

    ScrollTrigger.refresh();
}

document.addEventListener('DOMContentLoaded', () => {
    let savedLang = 'en';
    try {
        savedLang = localStorage.getItem('taihai_lang') || 'en';
    } catch (e) {}
    setLanguage(savedLang);

    document.querySelectorAll('.lang-btn[data-set-lang]').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.getAttribute('data-set-lang'));
        });
    });

    // ISO100 閱讀模式切換（策展排版 / 底片印樣）
    document.querySelectorAll('.layout-mode-btn[data-layout]').forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-layout');
            if (mode === currentGalleryLayout) return;
            currentGalleryLayout = mode;

            document.querySelectorAll('.layout-mode-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-layout') === mode);
            });

            const gallery = document.getElementById('gallery');
            if (gallery && !gallery.classList.contains('featured-mode')) {
                gallery.classList.remove('editorial-layout', 'contact-layout');
                gallery.classList.add(mode === 'contact' ? 'contact-layout' : 'editorial-layout');
                gsap.fromTo(gallery.children, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.02, ease: 'power2.out', clearProps: 'transform' });
                ScrollTrigger.refresh();
            }
        });
    });
});

// 控制頂部導覽列狀態
function updateHeaderAppearance() {
    const header = document.getElementById('main-header');
    const cover = document.getElementById('cover-hero');
    if (!header) return;

    if (document.body.classList.contains('moment-mode')) {
        header.classList.add('on-cover');
        return;
    }

    const isCoverVisible = cover && !cover.classList.contains('hide');
    if (isCoverVisible && window.scrollY < (cover.offsetHeight - 90)) {
        header.classList.add('on-cover');
    } else {
        header.classList.remove('on-cover');
    }
}
window.addEventListener('scroll', updateHeaderAppearance, { passive: true });
window.addEventListener('resize', updateHeaderAppearance, { passive: true });

// ==========================================
// WebGL 動態海浪著色器（手機端自動鎖定 1x 解析度以確保高幀率流暢）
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
            varying vec2 v_uv;

            void main() {
                float canvasAspect = u_res.x / u_res.y;
                float imgAspect = u_imgRes.x / u_imgRes.y;

                vec2 uv = v_uv;
                if (canvasAspect > imgAspect) {
                    float scaleY = imgAspect / canvasAspect;
                    uv.y = uv.y * scaleY + (1.0 - scaleY) * 0.55;
                } else {
                    float scaleX = canvasAspect / imgAspect;
                    uv.x = uv.x * scaleX + (1.0 - scaleX) * 0.5;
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
            const shader = gl.createShader(type);
            gl.shaderSource(shader, src);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
            return shader;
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

        let mouseX = 0.5, targetMouseX = 0.5;
        window.addEventListener('mousemove', (e) => {
            targetMouseX = e.clientX / window.innerWidth;
        }, { passive: true });

        document.body.classList.add('ocean-webgl-active');
        const startTime = performance.now();

        const render = (now) => {
            requestAnimationFrame(render);
            if (document.hidden || cover.classList.contains('hide') || window.scrollY > cover.offsetHeight + 80) {
                return;
            }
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

// 1.2 秒底片過片進場幕（同次瀏覽只播一次）+ 自動將 logo-header.jpg 轉為純白透明 PNG
document.addEventListener('DOMContentLoaded', () => {
    initOceanWaveShader();

    const preloader = document.getElementById('film-preloader');
    const bar = document.getElementById('preloader-bar');
    const counter = document.getElementById('preloader-counter');

    let introSeen = false;
    try {
        introSeen = sessionStorage.getItem('taihai_intro_seen') === '1';
    } catch (e) {}

    if (preloader) {
        if (introSeen) {
            preloader.remove();
        } else if (bar && counter) {
            try { sessionStorage.setItem('taihai_intro_seen', '1'); } catch (e) {}
            const progressObj = { val: 0 };
            gsap.to(progressObj, {
                val: 100,
                duration: 1.1,
                ease: "power2.inOut",
                onUpdate: () => {
                    const pct = Math.round(progressObj.val);
                    counter.textContent = pct < 10 ? `0${pct}%` : `${pct}%`;
                    bar.style.width = `${pct}%`;
                },
                onComplete: () => {
                    gsap.to(preloader, {
                        yPercent: -100,
                        duration: 0.7,
                        ease: "power4.inOut",
                        onComplete: () => preloader.remove()
                    });
                }
            });
        }
    }

    const logoImg = document.querySelector('.cover-main-logo');
    if (!logoImg) return;

    const processLogoToTransparentWhite = () => {
        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = logoImg.naturalWidth;
            canvas.height = logoImg.naturalHeight;
            ctx.drawImage(logoImg, 0, 0);

            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imgData.data;

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const brightness = (r * 0.299 + g * 0.587 + b * 0.114);
                
                data[i] = 255;
                data[i + 1] = 255;
                data[i + 2] = 255;

                if (brightness > 215) {
                    data[i + 3] = 0;
                } else if (brightness < 90) {
                    data[i + 3] = 255;
                } else {
                    data[i + 3] = Math.round(((215 - brightness) / 125) * 255);
                }
            }

            ctx.putImageData(imgData, 0, 0);
            logoImg.src = canvas.toDataURL('image/png');
        } catch (e) {
            console.warn('Logo canvas conversion skipped:', e);
        }
    };

    if (logoImg.complete && logoImg.naturalWidth > 0) {
        processLogoToTransparentWhite();
    } else {
        logoImg.addEventListener('load', processLogoToTransparentWhite, { once: true });
    }
});

// ==========================================
// 圖片預載驗證工具
// ==========================================
const imageProbeCache = new Map();

function probeImage(photo) {
    if (imageProbeCache.has(photo.src)) {
        return imageProbeCache.get(photo.src);
    }

    const promise = new Promise((resolve) => {
        const tryLoad = (url, retried) => {
            const img = new Image();
            img.decoding = 'async';
            img.onload = () => {
                resolve({
                    ok: true,
                    src: url,
                    width: img.naturalWidth || 4,
                    height: img.naturalHeight || 5
                });
            };
            img.onerror = () => {
                if (!retried) {
                    const ext = url.split('.').pop();
                    const altUrl = url.replace('.' + ext, ext === 'jpg' ? '.JPG' : '.jpg');
                    tryLoad(altUrl, true);
                } else {
                    resolve({ ok: false });
                }
            };
            img.src = url;
        };
        tryLoad(photo.src, false);
    });

    imageProbeCache.set(photo.src, promise);
    return promise;
}

function buildPhotoItem(src, category, plateNum) {
    const fileName = src.split('/').pop();
    const custom = CUSTOM_CAPTIONS[fileName];
    const zhCatMap = { people: '人物', things: '靜物', place: '風景' };

    return {
        src,
        category,
        shortEn: custom ? custom.en : `${category.toUpperCase()}`,
        shortZh: custom ? custom.zh : `${zhCatMap[category] || category}`,
        captionEn: custom ? `${category.toUpperCase()} · ${custom.en}` : `${category.toUpperCase()} · PLATE ${plateNum}`,
        captionZh: custom ? `${zhCatMap[category] || category} · ${custom.zh}` : `${zhCatMap[category] || category} · 圖錄 ${plateNum}`
    };
}

function generatePhotoList(folderName, prefix, maxCount, ext = 'jpg') {
    const photoArray = [];
    for (let i = 1; i <= maxCount; i++) {
        const plateNum = i < 10 ? `0${i}` : `${i}`;
        const src = `./images/${folderName}/${prefix} (${i}).${ext}`;
        photoArray.push(buildPhotoItem(src, folderName, plateNum));
    }
    return photoArray;
}

const photoDatabase = {
    people: { photos: generatePhotoList('people', 'people', ARCHIVE_COUNTS.people, 'jpg') }, 
    things: { photos: generatePhotoList('things', 'things', ARCHIVE_COUNTS.things, 'JPG') },
    place:  { photos: generatePhotoList('place',  'place',  ARCHIVE_COUNTS.place,  'JPG') }  
};

const featuredPhotos = [
    buildPhotoItem('./images/people/people (3).jpg', 'people', '01'),
    buildPhotoItem('./images/things/things (3).JPG', 'things', '02'),
    buildPhotoItem('./images/place/place (10).JPG',  'place',  '03'),
    buildPhotoItem('./images/people/people (4).jpg', 'people', '04'),
    buildPhotoItem('./images/place/place (2).JPG',   'place',  '05'),
    buildPhotoItem('./images/things/things (1).JPG', 'things', '06')
];

// ==========================================
// MOMENT：純黑極簡 3D 無限斜向流動畫廊
// ==========================================
let streamInitialized = false;
let streamCards = [];
let streamOffset = 0, targetStreamOffset = 0;
let streamRotY = 0, targetStreamRotY = 0;
let streamTiltX = -6, targetStreamTiltX = -6;
let isStreamDragging = false;
let isHoveringStreamCard = false;
let streamMotionEnabled = false;

function resetStreamView() {
    targetStreamOffset = 0;
    targetStreamRotY = 0;
    targetStreamTiltX = -6;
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
    if (motionBtn) {
        motionBtn.style.display = isTouchDevice ? 'inline-block' : 'none';
    }

    if (!streamInitialized) {
        const streamPhotos = [
            buildPhotoItem('./images/people/people (3).jpg', 'people', '01'),
            buildPhotoItem('./images/place/place (2).JPG',   'place',  '02'),
            buildPhotoItem('./images/things/things (3).JPG', 'things', '03'),
            buildPhotoItem('./images/people/people (4).jpg', 'people', '04'),
            buildPhotoItem('./images/place/place (10).JPG',  'place',  '05'),
            buildPhotoItem('./images/things/things (1).JPG', 'things', '06'),
            buildPhotoItem('./images/people/people (1).jpg', 'people', '07'),
            buildPhotoItem('./images/place/place (1).JPG',   'place',  '08'),
            buildPhotoItem('./images/things/things (2).JPG', 'things', '09'),
            buildPhotoItem('./images/people/people (2).jpg', 'people', '10'),
            buildPhotoItem('./images/place/place (3).JPG',   'place',  '11'),
            buildPhotoItem('./images/things/things (4).JPG', 'things', '12'),
            buildPhotoItem('./images/people/people (5).jpg', 'people', '13'),
            buildPhotoItem('./images/place/place (4).JPG',   'place',  '14'),
            buildPhotoItem('./images/people/people (14).jpg','people', '15'),
            buildPhotoItem('./images/place/place (5).JPG',   'place',  '16')
        ];

        const fallbackPool = [
            './images/people/people (3).jpg',
            './images/place/place (2).JPG',
            './images/things/things (3).JPG',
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
                if (!this.dataset.retried) {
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
            card.addEventListener('pointerdown', (e) => {
                downX = e.clientX;
                downY = e.clientY;
            });
            card.addEventListener('pointerup', (e) => {
                if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
                    currentPhotoList = streamPhotos;
                    activePhotoIndex = idx;
                    openLightbox(photo.src);
                }
            });

            pivot.appendChild(card);
            streamCards.push({ el: card, shade: shade, index: idx });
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

            targetStreamRotY += dx * 0.28;
            targetStreamOffset -= dy * 0.00055;
            targetStreamTiltX = Math.max(-18, Math.min(10, targetStreamTiltX - dy * 0.025));
        });

        window.addEventListener('pointerup', () => {
            isStreamDragging = false;
        });

        stage.addEventListener('wheel', (e) => {
            if (!document.body.classList.contains('moment-mode')) return;
            e.preventDefault();
            targetStreamOffset += e.deltaY * 0.00028;
            targetStreamRotY -= e.deltaY * 0.04;
        }, { passive: false });

        window.addEventListener('keydown', (e) => {
            if (!document.body.classList.contains('moment-mode')) return;
            if (document.getElementById('lightbox').classList.contains('show')) return;

            if (e.key === 'ArrowLeft') { targetStreamRotY += 32; }
            else if (e.key === 'ArrowRight') { targetStreamRotY -= 32; }
            else if (e.key === 'ArrowUp') { targetStreamOffset -= 0.06; }
            else if (e.key === 'ArrowDown') { targetStreamOffset += 0.06; }
            else if (e.key === 'Home') {
                e.preventDefault();
                resetStreamView();
            }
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
                        if (typeof e.gamma === 'number') targetStreamRotY += e.gamma * 0.035;
                        if (typeof e.beta === 'number') targetStreamOffset += (e.beta - 45) * 0.00004;
                    }, { passive: true });
                    streamMotionEnabled = true;
                    motionBtn.textContent = i18nDict[currentLang].tiltActive;
                    motionBtn.classList.add('active');
                } catch (err) {
                    console.warn('Orientation unavailable:', err);
                }
            });
        }

        gsap.ticker.add(() => {
            if (!document.body.classList.contains('moment-mode')) return;

            if (!isStreamDragging && !isHoveringStreamCard) {
                targetStreamOffset += 0.00042;
                targetStreamRotY -= 0.06;
            }

            streamOffset += (targetStreamOffset - streamOffset) * 0.075;
            streamRotY += (targetStreamRotY - streamRotY) * 0.075;
            streamTiltX += (targetStreamTiltX - streamTiltX) * 0.075;

            const isMobile = window.innerWidth < 768;
            const radius = isMobile ? 250 : 480;
            const heightSpan = isMobile ? 980 : 1380;
            const totalTurnsDeg = 640;
            const count = streamCards.length;

            pivot.style.transform = `rotateX(${streamTiltX.toFixed(2)}deg) rotateZ(-7deg)`;

            for (let i = 0; i < count; i++) {
                const item = streamCards[i];
                const rawP = (i / count) + streamOffset;
                const p = ((rawP % 1) + 1) % 1;

                const angleDeg = (p - 0.5) * totalTurnsDeg + streamRotY;
                const rad = (angleDeg * Math.PI) / 180;
                const x = Math.sin(rad) * radius;
                const z = Math.cos(rad) * radius;
                const y = (0.5 - p) * heightSpan;

                const edgeFade = Math.min(1, p / 0.13) * Math.min(1, (1 - p) / 0.13);
                const frontness = (Math.cos(rad) + 1) * 0.5;
                const alpha = edgeFade * (0.35 + frontness * 0.65);
                const shadeAlpha = (1 - frontness) * 0.68;

                item.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${angleDeg.toFixed(1)}deg)`;
                item.el.style.opacity = alpha.toFixed(3);
                item.shade.style.opacity = shadeAlpha.toFixed(2);
            }
        });

        streamInitialized = true;
    }

    if (resetBtn) {
        resetBtn.onclick = resetStreamView;
    }

    resetStreamView();
    stage.focus({ preventScroll: true });
}

// ==========================================
// ISO100 風格策展畫廊渲染引擎（不規則雜誌節奏 + 底片印樣切換 + 快速預載）
// ==========================================
let activeRenderSession = 0;
let currentSourceList = [];
let scanCursor = 0;
let loadedGalleryItems = [];
let isLoadingBatch = false;
let isArchiveExhausted = false;
const BATCH_SIZE = 12;

let currentPhotoList = [];
let activePhotoIndex = 0;

function showInitialSkeletons(gallery, count) {
    for (let i = 0; i < count; i++) {
        const sk = document.createElement('div');
        sk.className = 'gallery-skeleton';
        sk.innerHTML = '<div class="gallery-skeleton-box"></div><div class="gallery-skeleton-line"></div>';
        gallery.appendChild(sk);
    }
}

function clearInitialSkeletons(gallery) {
    gallery.querySelectorAll('.gallery-skeleton').forEach(el => el.remove());
}

function createGalleryCardElement(item, globalIndex) {
    const plateNum = (globalIndex + 1) < 10 ? `0${globalIndex + 1}` : `${globalIndex + 1}`;
    const card = document.createElement('div');
    card.className = `gallery-item ${item.category}`;

    const frame = document.createElement('div');
    frame.className = 'gallery-item-frame';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.captionEn || `${item.category} photography`;
    img.decoding = 'async';
    frame.appendChild(img);

    const meta = document.createElement('div');
    meta.className = 'gallery-item-meta';
    const captionText = currentLang === 'zh' ? item.shortZh : item.shortEn;
    meta.innerHTML = `<span>${plateNum}</span><span class="gallery-item-caption">${captionText}</span>`;

    card.addEventListener('click', () => {
        currentPhotoList = loadedGalleryItems;
        activePhotoIndex = globalIndex;
        openLightbox(item.src);
    });

    card.appendChild(frame);
    card.appendChild(meta);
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
            loadMoreBatch(activeRenderSession, false, false);
        });

        container.appendChild(btn);
    } else if (loadedGalleryItems.length > 0) {
        const endMark = document.createElement('div');
        endMark.className = 'archive-end-mark';
        endMark.textContent = i18nDict[currentLang].endOfArchive(loadedGalleryItems.length);
        container.appendChild(endMark);
    }
}

async function loadMoreBatch(sessionId, isFeatured, isInitial = false) {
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
    let skeletonsCleared = !isInitial;

    while (addedInThisBatch < targetCount && scanCursor < currentSourceList.length && consecutiveMisses < 4) {
        if (sessionId !== activeRenderSession) return;

        const slice = currentSourceList.slice(scanCursor, scanCursor + WAVE_SIZE);
        scanCursor += slice.length;

        const wavePromises = slice.map(async (photo) => {
            const probe = await probeImage(photo);
            if (sessionId !== activeRenderSession) return;

            if (probe.ok) {
                consecutiveMisses = 0;
                if (!skeletonsCleared) {
                    clearInitialSkeletons(gallery);
                    skeletonsCleared = true;
                }

                const item = {
                    ...photo,
                    src: probe.src
                };
                const globalIndex = loadedGalleryItems.length;
                loadedGalleryItems.push(item);
                addedInThisBatch++;

                const card = createGalleryCardElement(item, globalIndex);
                gsap.set(card, { y: 20, autoAlpha: 0 });
                gallery.appendChild(card);

                gsap.to(card, {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.55,
                    ease: "power2.out",
                    clearProps: "transform"
                });
            } else {
                consecutiveMisses++;
            }
        });

        await Promise.all(wavePromises);
    }

    if (sessionId !== activeRenderSession) return;

    if (!skeletonsCleared) {
        clearInitialSkeletons(gallery);
    }

    if (scanCursor >= currentSourceList.length || consecutiveMisses >= 4) {
        isArchiveExhausted = true;
    }

    if (loadedGalleryItems.length === 0) {
        gallery.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; padding: 60px 0; color: #555;">${i18nDict[currentLang].empty}</p>`;
    }

    currentPhotoList = loadedGalleryItems;
    isLoadingBatch = false;
    updateGalleryFooterControls(isFeatured);
    ScrollTrigger.refresh();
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

    gallery.innerHTML = '';
    gallery.classList.remove('featured-mode', 'editorial-layout', 'contact-layout');

    if (isFeatured) {
        gallery.classList.add('featured-mode');
    } else {
        gallery.classList.add(currentGalleryLayout === 'contact' ? 'contact-layout' : 'editorial-layout');
    }

    if (footerControls) footerControls.innerHTML = '';
    showInitialSkeletons(gallery, 3);

    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });
    updateHeaderAppearance();

    loadMoreBatch(sessionId, isFeatured, true);
}

// ==========================================
// 策展燈箱（含手機左右滑動手勢切換）
// ==========================================
function updateLightboxMetadata() {
    const plateEl = document.getElementById('lightbox-plate-id');
    const captionEl = document.getElementById('lightbox-caption');
    const currentItem = currentPhotoList[activePhotoIndex];
    const currNum = (activePhotoIndex + 1) < 10 ? `0${activePhotoIndex + 1}` : `${activePhotoIndex + 1}`;
    const totalNum = currentPhotoList.length < 10 ? `0${currentPhotoList.length}` : `${currentPhotoList.length}`;

    if (plateEl) {
        plateEl.textContent = currentLang === 'zh'
            ? `圖錄 ${currNum} / ${totalNum}`
            : `PLATE ${currNum} / ${totalNum}`;
    }
    if (captionEl) {
        if (currentItem) {
            captionEl.textContent = currentLang === 'zh'
                ? (currentItem.captionZh || '太海影像檔案館 · 手動對焦')
                : (currentItem.captionEn || 'TAIHAI ARCHIVE · MANUAL FOCUS');
        } else {
            captionEl.textContent = currentLang === 'zh'
                ? '太海影像檔案館 · 手動對焦'
                : 'TAIHAI ARCHIVE · MANUAL FOCUS';
        }
    }
}

function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src;
    updateLightboxMetadata();
    
    lightbox.classList.add('show');
    gsap.set(lightboxImg, { opacity: 1 });
    lenis.stop();
}

function changePhoto(direction) {
    if (!currentPhotoList.length) return;
    activePhotoIndex = (activePhotoIndex + direction + currentPhotoList.length) % currentPhotoList.length;
    const newPhoto = currentPhotoList[activePhotoIndex];
    const lightboxImg = document.getElementById('lightbox-img');
    updateLightboxMetadata();
    
    gsap.to(lightboxImg, { opacity: 0, duration: 0.14, onComplete: () => {
        lightboxImg.src = newPhoto.src;
        gsap.to(lightboxImg, { opacity: 1, duration: 0.28, ease: "power2.out" });
    }});
}

const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); changePhoto(-1); });
if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); changePhoto(1); });

document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('show')) return;
    
    if (e.key === 'ArrowLeft') { changePhoto(-1); } 
    else if (e.key === 'ArrowRight') { changePhoto(1); }
    else if (e.key === 'Escape') { closeLightbox(); } 
});

let lbTouchStartX = 0;
const lightboxEl = document.getElementById('lightbox');
if (lightboxEl) {
    lightboxEl.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) lbTouchStartX = e.touches[0].clientX;
    }, { passive: true });
    lightboxEl.addEventListener('touchend', (e) => {
        if (!lightboxEl.classList.contains('show') || !e.changedTouches.length) return;
        const diffX = e.changedTouches[0].clientX - lbTouchStartX;
        if (Math.abs(diffX) > 48) {
            changePhoto(diffX < 0 ? 1 : -1);
        }
    }, { passive: true });

    lightboxEl.addEventListener('click', (e) => {
        if (e.target !== document.getElementById('lightbox-img') && 
            !e.target.closest('#lightbox-prev') && 
            !e.target.closest('#lightbox-next')) {
            closeLightbox();
        }
    });
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('show');
    if (!document.body.classList.contains('moment-mode')) {
        lenis.start();
    }
}

// ==========================================
// 切換分頁視圖
// ==========================================
function switchView(target) {
    currentViewTarget = target;
    const cover = document.getElementById('cover-hero');
    const frontpage = document.getElementById('frontpage');
    const momentStage = document.getElementById('moment-stage');

    document.querySelectorAll('.filter-btn').forEach(n => n.classList.remove('active'));
    const activeNavBtn = document.querySelector(`header nav [data-target="${target}"]`);
    if (activeNavBtn) activeNavBtn.classList.add('active');

    updateSeriesIntroAndHeader();

    if (target === 'moment') {
        document.body.classList.remove('category-view');
        document.body.classList.add('moment-mode');
        if (cover) cover.classList.add('hide');
        if (frontpage) frontpage.classList.add('hide');
        if (momentStage) momentStage.classList.remove('hide');
        lenis.stop();
        initMomentStream();
    } else if (target === 'all') {
        document.body.classList.remove('category-view', 'moment-mode');
        if (momentStage) momentStage.classList.add('hide');
        if (cover) cover.classList.remove('hide');
        if (frontpage) frontpage.classList.remove('hide');
        lenis.start();
        renderPhotos(featuredPhotos, true);
    } else {
        document.body.classList.remove('moment-mode');
        document.body.classList.add('category-view');
        if (momentStage) momentStage.classList.add('hide');
        if (cover) cover.classList.add('hide');
        if (frontpage) frontpage.classList.add('hide');
        lenis.start();
        renderPhotos(photoDatabase[target].photos, false);
    }
    updateHeaderAppearance();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.getAttribute('data-action') === 'about') { 
            if (document.body.classList.contains('moment-mode')) {
                switchView('all');
                setTimeout(() => lenis.scrollTo('#about', { offset: -70 }), 80);
            } else {
                lenis.scrollTo('#about', { offset: -70 }); 
            }
            return; 
        }
        if (this.getAttribute('target') === '_blank') return;
        e.preventDefault();
        
        const target = this.getAttribute('data-target');
        if (!target) return; 
        switchView(target);
    });
});

document.querySelectorAll('[data-jump]').forEach(el => {
    el.addEventListener('click', function() {
        const target = this.getAttribute('data-jump');
        if (target === 'all') {
            lenis.scrollTo('#frontpage', { offset: -65 });
        } else {
            switchView(target);
        }
    });
});

document.getElementById('logo-btn').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('all');
});

document.addEventListener('DOMContentLoaded', () => {
    renderPhotos(featuredPhotos, true);
    updateSeriesIntroAndHeader();
    updateHeaderAppearance();

    gsap.fromTo(".cover-main-logo", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.4 });

    gsap.utils.toArray('.editorial-hero').forEach(section => {
        const img = section.querySelector('.hero-left-image');
        const titles = section.querySelectorAll('.gsap-hero-title');
        const proses = section.querySelectorAll('.gsap-hero-prose');
        const subtitles = section.querySelectorAll('.gsap-hero-subtitle');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true,
                onEnter: () => { section.dataset.revealed = '1'; }
            }
        });

        tl.fromTo(img, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, ease: "power3.out" })
          .fromTo(titles, { y: 25, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.0, ease: "power3.out" }, "-=0.8")
          .fromTo(proses, { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out" }, "-=0.7")
          .fromTo(subtitles, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, "-=0.5");
    });
});

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dragstart', e => { if (e.target.tagName.toLowerCase() === 'img') e.preventDefault(); });
document.addEventListener('keydown', e => { if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && (e.key === 'I' || e.key === 'i' || e.key === 'S' || e.key === 's'))) e.preventDefault(); });

document.addEventListener('DOMContentLoaded', () => {
    const fabMenu = document.getElementById('fab-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const sideNav = document.querySelector('.side-nav');
    const mainNav = document.querySelector('header nav');

    if (!fabMenu || !sideMenu || !mainNav || !sideNav) return;
    
    sideNav.innerHTML = mainNav.innerHTML;
    sideNav.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));

    sideNav.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function(e) { 
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const action = this.getAttribute('data-action');
            if (targetId) { 
                const mainBtn = document.querySelector(`header nav [data-target="${targetId}"]`); 
                if (mainBtn) mainBtn.click(); 
            } else if (action === 'about') { 
                const aboutBtn = document.querySelector('header nav [data-action="about"]'); 
                if (aboutBtn) aboutBtn.click(); 
            }
            sideMenu.classList.remove('open');
        });
    });
    
    fabMenu.addEventListener('click', () => sideMenu.classList.add('open'));
    if (closeMenu) { closeMenu.addEventListener('click', () => sideMenu.classList.remove('open')); }
    window.addEventListener('scroll', () => { 
        if (window.scrollY > 300 && !document.body.classList.contains('moment-mode')) { fabMenu.classList.add('visible'); } 
        else { fabMenu.classList.remove('visible'); sideMenu.classList.remove('open'); } 
    });
});

// 第 3 幕宣言逐字浮現動畫
document.addEventListener('DOMContentLoaded', () => {
    const aboutSection = document.getElementById('about');
    const aboutTrigger = document.querySelector('#about .about-text');
    const aboutTexts = document.querySelectorAll('#about .main-text');
    if (!aboutTrigger || !aboutTexts.length) return;

    const cjkRegex = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/;

    aboutTexts.forEach(p => {
        let newHtml = '';
        
        p.childNodes.forEach(node => {
            if (node.nodeType === 3) { 
                const text = node.nodeValue;
                const tokens = text.split(/(\s+)/); 
                
                tokens.forEach(token => {
                    if (!token.trim()) {
                        newHtml += token;
                    } else if (cjkRegex.test(token)) {
                        token.split('').forEach(char => {
                            newHtml += `<span class="ink-char">${char}</span>`;
                        });
                    } else {
                        newHtml += `<span style="display:inline-block;">`;
                        token.split('').forEach(char => {
                            newHtml += `<span class="ink-char">${char}</span>`;
                        });
                        newHtml += `</span>`;
                    }
                });
            } else if (node.nodeType === 1) {
                const tagName = node.tagName.toLowerCase();
                const text = node.innerText;
                let innerHtml = '';
                text.split('').forEach(char => {
                    innerHtml += `<span class="ink-char">${char}</span>`;
                });
                newHtml += `<${tagName}>${innerHtml}</${tagName}>`;
            }
        });
        
        p.innerHTML = newHtml;
        
        gsap.to(p.querySelectorAll('.ink-char'), {
            scrollTrigger: {
                trigger: aboutTrigger,
                start: "top 92%",
                once: true,
                onEnter: () => { if (aboutSection) aboutSection.dataset.revealed = '1'; }
            },
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.012,
            ease: "power2.out"
        });
    });
});