gsap.registerPlugin(ScrollTrigger);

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

// 加上防抖機制，避免圖片載入時頻繁觸發 ScrollTrigger.refresh() 造成卡頓
let resizeTimer;
const resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});
resizeObserver.observe(document.body);

// 控制頂部導覽列在封面與內容區之間的透明/毛玻璃切換
function updateHeaderAppearance() {
    const header = document.getElementById('main-header');
    const cover = document.getElementById('cover-hero');
    if (!header) return;

    const isCoverVisible = cover && !cover.classList.contains('hide');
    if (isCoverVisible && window.scrollY < (cover.offsetHeight - 90)) {
        header.classList.add('on-cover');
    } else {
        header.classList.remove('on-cover');
    }
}
window.addEventListener('scroll', updateHeaderAppearance, { passive: true });
window.addEventListener('resize', updateHeaderAppearance, { passive: true });

function generatePhotoList(folderName, prefix, maxCount, ext = 'jpg') {
    let photoArray = [];
    for (let i = 1; i <= maxCount; i++) {
        photoArray.push({ src: `./images/${folderName}/${prefix} (${i}).${ext}`, category: folderName, failed: false });
    }
    return photoArray;
}

const photoDatabase = {
    people: { photos: generatePhotoList('people', 'people', 100, 'jpg') }, 
    things: { photos: generatePhotoList('things', 'things', 100, 'JPG') },
    place: { photos: generatePhotoList('place', 'place', 100, 'JPG') }  
};

const featuredPhotos = [
    { src: './images/people/people (3).jpg', category: 'people', failed: false },
    { src: './images/things/things (3).JPG', category: 'things', failed: false },
    { src: './images/place/place (10).JPG', category: 'place', failed: false },
    { src: './images/people/people (4).jpg', category: 'people', failed: false },
    { src: './images/place/place (2).JPG', category: 'place', failed: false },
    { src: './images/things/things (1).JPG', category: 'things', failed: false }
];

if (window.simpleObserver) window.simpleObserver.disconnect();

window.simpleObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const card = entry.target;
            gsap.to(card, { 
                y: 0, 
                autoAlpha: 1, 
                duration: 0.7, 
                ease: "power2.out",
                clearProps: "transform" 
            });
            observer.unobserve(card); 
        }
    });
}, { rootMargin: "80px 0px", threshold: 0.05 });

let currentPhotoList = []; 
let activePhotoIndex = 0;  
let currentPage = 1;
const itemsPerPage = 15;

function renderPhotos(photoArray, isFeatured = false, isLoadMore = false) {
    const gallery = document.getElementById('gallery');
    
    if (!isLoadMore) {
        gallery.innerHTML = ''; 
        window.simpleObserver.disconnect(); 
        currentPhotoList = photoArray; 
        currentPage = 1;
        photoArray.forEach(p => p.failed = false); 
    }

    if (isFeatured) { gallery.classList.add('featured-mode'); } 
    else { gallery.classList.remove('featured-mode'); }

    if (!photoArray || photoArray.length === 0) { 
        gallery.innerHTML = '<p style="text-align:center; padding: 50px; color: #888;">尚未發現照片。</p>'; 
        return; 
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const batch = photoArray.slice(startIndex, endIndex);

    batch.forEach((photo, index) => {
        const globalIndex = startIndex + index;
        const card = document.createElement('div');
        card.className = `gallery-item ${photo.category}`;
        gsap.set(card, { y: 40, autoAlpha: 0 });

        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = `${photo.category} photography`;
        img.loading = "lazy"; 
        
        img.onerror = function() {
            if (!this.dataset.retried) {
                this.dataset.retried = true; 
                let currentExt = photo.src.split('.').pop();
                let newExt = currentExt === 'jpg' ? 'JPG' : 'jpg';
                this.src = photo.src.replace('.' + currentExt, '.' + newExt);
            } else { 
                card.remove(); 
                photo.failed = true;
            }
        };

        card.addEventListener('click', () => {
            activePhotoIndex = globalIndex; 
            openLightbox(img.src); 
        });

        card.appendChild(img);
        gallery.appendChild(card);
        window.simpleObserver.observe(card);
    });

    if (!isLoadMore) {
        window.scrollTo(0, 0);
        lenis.scrollTo(0, { immediate: true });
    }

    manageLoadMoreButton(photoArray.length, endIndex);
    updateHeaderAppearance();
}

function manageLoadMoreButton(totalItems, currentIndex) {
    let btnContainer = document.getElementById('load-more-container');
    
    if (currentIndex >= totalItems) {
        if (btnContainer) btnContainer.remove();
        return;
    }

    if (!btnContainer) {
        btnContainer = document.createElement('div');
        btnContainer.id = 'load-more-container';
        btnContainer.style.cssText = "text-align: center; margin: 60px 0 20px 0; width: 100%; clear: both;"; 
        
        const btn = document.createElement('button');
        btn.id = 'load-more-btn';
        btn.textContent = 'LOAD MORE';
        btn.style.cssText = "background: transparent; border: 1px solid var(--color-text); color: var(--color-text); padding: 12px 40px; font-family: var(--font-body); font-size: 1rem; cursor: pointer; transition: all 0.3s ease; letter-spacing: 0.15em; text-transform: uppercase;";
        
        btn.onmouseover = () => { btn.style.background = 'var(--color-text)'; btn.style.color = 'var(--color-bg)'; };
        btn.onmouseout = () => { btn.style.background = 'transparent'; btn.style.color = 'var(--color-text)'; };

        btn.addEventListener('click', function() {
            this.textContent = 'LOADING...';
            this.style.opacity = '0.5';
            this.style.pointerEvents = 'none';

            setTimeout(() => {
                currentPage++;
                renderPhotos(currentPhotoList, document.getElementById('gallery').classList.contains('featured-mode'), true);
                
                this.textContent = 'LOAD MORE';
                this.style.opacity = '1';
                this.style.pointerEvents = 'auto';

                ScrollTrigger.refresh();
            }, 100); 
        });

        btnContainer.appendChild(btn);
        const gallery = document.getElementById('gallery');
        gallery.parentNode.insertBefore(btnContainer, gallery.nextSibling);
    }
}

function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src; 
    delete lightboxImg.dataset.retried;
    
    lightbox.classList.add('show');
    gsap.set(lightboxImg, { opacity: 1 }); 
    lenis.stop(); 
}

function changePhoto(direction) {
    let nextIndex = activePhotoIndex;
    let attempts = 0;
    const maxAttempts = currentPhotoList.length;

    do {
        nextIndex = (nextIndex + direction + currentPhotoList.length) % currentPhotoList.length;
        attempts++;
        if (attempts > maxAttempts) return;
    } while (currentPhotoList[nextIndex].failed); 

    activePhotoIndex = nextIndex;
    const newPhoto = currentPhotoList[activePhotoIndex];
    const lightboxImg = document.getElementById('lightbox-img');
    
    gsap.to(lightboxImg, { opacity: 0, duration: 0.15, onComplete: () => {
        delete lightboxImg.dataset.retried;
        lightboxImg.src = newPhoto.src;
        
        lightboxImg.onerror = function() {
            if (!this.dataset.retried) {
                this.dataset.retried = true;
                let currentExt = newPhoto.src.split('.').pop();
                let newExt = currentExt === 'jpg' ? 'JPG' : 'jpg';
                this.src = newPhoto.src.replace('.' + currentExt, '.' + newExt);
            } else {
                currentPhotoList[activePhotoIndex].failed = true;
                changePhoto(direction); 
            }
        };

        gsap.to(lightboxImg, { opacity: 1, duration: 0.3, ease: "power2.out" });
    }});
}

const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

if(prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); changePhoto(-1); });
if(nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); changePhoto(1); });

document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('show')) return;
    
    if (e.key === 'ArrowLeft') { changePhoto(-1); } 
    else if (e.key === 'ArrowRight') { changePhoto(1); }
    else if (e.key === 'Escape') { closeLightbox(); } 
});

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('show');
    lenis.start();
}

document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target !== document.getElementById('lightbox-img') && 
        e.target !== document.getElementById('lightbox-prev') && 
        e.target !== document.getElementById('lightbox-next')) {
        closeLightbox();
    }
});

function switchView(target) {
    const cover = document.getElementById('cover-hero');
    const frontpage = document.getElementById('frontpage');

    document.querySelectorAll('.filter-btn').forEach(n => n.classList.remove('active'));
    const activeNavBtn = document.querySelector(`header nav [data-target="${target}"]`);
    if (activeNavBtn) activeNavBtn.classList.add('active');

    if (target === 'all') {
        document.body.classList.remove('category-view');
        if (cover) cover.classList.remove('hide');
        if (frontpage) frontpage.classList.remove('hide');
        renderPhotos(featuredPhotos, true);
    } else {
        document.body.classList.add('category-view');
        if (cover) cover.classList.add('hide');
        if (frontpage) frontpage.classList.add('hide');
        renderPhotos(photoDatabase[target].photos, false);
    }
    updateHeaderAppearance();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.id === 'about-btn') { 
            lenis.scrollTo('#about', { offset: -70 }); 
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
    updateHeaderAppearance();

    // 僅對左側卡片做進場動畫，避免對中央 Logo 套用 transform/opacity 破壞 mix-blend-mode
    gsap.fromTo(".series-card", { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.18, ease: "power3.out", delay: 0.25 });

    // 下方雙圖敘事區進場動畫
    gsap.utils.toArray('.editorial-hero').forEach(section => {
        const img = section.querySelector('.hero-left-image');
        const title = section.querySelector('.gsap-hero-title');
        const keywords = section.querySelectorAll('.gsap-keyword');
        const subtitle = section.querySelector('.gsap-hero-subtitle');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true
            }
        });

        tl.fromTo(img, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, ease: "power3.out" })
          .fromTo(title, { y: 25, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.0, ease: "power3.out" }, "-=0.8")
          .fromTo(keywords, { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" }, "-=0.7")
          .fromTo(subtitle, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, "-=0.5");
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
            if (targetId) { 
                const mainBtn = document.querySelector(`header nav [data-target="${targetId}"]`); 
                if(mainBtn) mainBtn.click(); 
            } else if (this.textContent.trim() === 'About Me') { 
                const aboutBtn = document.querySelector('header nav #about-btn'); 
                if(aboutBtn) aboutBtn.click(); 
            }
            sideMenu.classList.remove('open');
        });
    });
    
    fabMenu.addEventListener('click', () => sideMenu.classList.add('open'));
    if(closeMenu) { closeMenu.addEventListener('click', () => sideMenu.classList.remove('open')); }
    window.addEventListener('scroll', () => { 
        if (window.scrollY > 300) { fabMenu.classList.add('visible'); } 
        else { fabMenu.classList.remove('visible'); sideMenu.classList.remove('open'); } 
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const aboutTexts = document.querySelectorAll('#about .main-text');
    
    aboutTexts.forEach(p => {
        let newHtml = '';
        
        p.childNodes.forEach(node => {
            if (node.nodeType === 3) { 
                const text = node.nodeValue;
                const words = text.split(/(\s+)/); 
                
                words.forEach(word => {
                    if (!word.trim()) {
                        newHtml += word; 
                    } else {
                        newHtml += `<span style="display:inline-block;">`;
                        word.split('').forEach(char => {
                            newHtml += `<span class="ink-char">${char}</span>`;
                        });
                        newHtml += `</span>`;
                    }
                });
            } else if (node.nodeType === 1) { 
                 const tagName = node.tagName.toLowerCase();
                 const text = node.innerText;
                 const words = text.split(/(\s+)/);
                 let innerHtml = '';
                 
                 words.forEach(word => {
                    if (!word.trim()) {
                        innerHtml += word;
                    } else {
                        innerHtml += `<span style="display:inline-block;">`;
                        word.split('').forEach(char => {
                            innerHtml += `<span class="ink-char">${char}</span>`;
                        });
                        innerHtml += `</span>`;
                    }
                 });
                 newHtml += `<${tagName}>${innerHtml}</${tagName}>`;
            }
        });
        
        p.innerHTML = newHtml;
        
        gsap.to(p.querySelectorAll('.ink-char'), {
            scrollTrigger: {
                trigger: p, 
                start: "top 90%", 
                end: "bottom 75%", 
                scrub: 0.5, 
            },
            opacity: 1,
            y: 0,
            stagger: 0.03, 
            ease: "none" 
        });
    });
});