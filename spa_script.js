document.addEventListener('DOMContentLoaded', function() {
    
    // 1. IMAGE SLIDER
    const wrapper = document.getElementById('sliderWrapper');
    if (wrapper) {
        const originalCards = Array.from(wrapper.querySelectorAll('.slider-card'));
        const totalReal = originalCards.length;
        const cardWidth = 220;
        const firstTwo = originalCards.slice(0, 2);
        const lastTwo = originalCards.slice(-2);
        lastTwo.forEach(card => { const clone = card.cloneNode(true); wrapper.insertBefore(clone, wrapper.firstChild); });
        firstTwo.forEach(card => { const clone = card.cloneNode(true); wrapper.appendChild(clone); });
        const allCards = wrapper.querySelectorAll('.slider-card');
        let currentIndex = 2; let isTransitioning = false;
        function setActiveCard() { allCards.forEach(card => card.classList.remove('active')); if (allCards[currentIndex]) allCards[currentIndex].classList.add('active'); }
        function moveToIndex(index, animate = true) { wrapper.style.transition = animate ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'none'; const offset = (index - 1) * cardWidth - 30; wrapper.style.transform = `translateX(-${offset}px)`; }
        function updateSlider(animate = true) { setActiveCard(); moveToIndex(currentIndex, animate); }
        function nextSlide() { if (isTransitioning) return; isTransitioning = true; currentIndex++; updateSlider(true); }
        wrapper.addEventListener('transitionend', function(e) { if (e.propertyName !== 'transform') return; if (currentIndex >= totalReal + 2) { currentIndex = 2; updateSlider(false); } isTransitioning = false; });
        updateSlider(false); setInterval(nextSlide, 3500);
    }

    // 2. VIDEO CAROUSEL
    const mainVideo = document.getElementById('mainVideo');
    const thumbnails = document.querySelectorAll('.video-thumb');
    if (mainVideo && thumbnails.length > 0) {
        let currentVideoIndex = 0;
        thumbnails.forEach((thumb, index) => { thumb.addEventListener('click', () => changeVideo(index)); });
        function changeVideo(index) {
            thumbnails.forEach(t => t.classList.remove('active')); thumbnails[index].classList.add('active');
            const videoSrc = thumbnails[index].getAttribute('data-video'); mainVideo.style.opacity = '0';
            setTimeout(() => { mainVideo.src = videoSrc; mainVideo.load(); mainVideo.oncanplay = () => { mainVideo.play(); mainVideo.style.opacity = '1'; }; }, 500);
            currentVideoIndex = index;
        }
        setInterval(() => { changeVideo((currentVideoIndex + 1) % thumbnails.length); }, 10000);
    }

    // 3. SERVICES SWITCHER
    const services = [
        { name: "Signature Massage with Stretching", price: "$89", duration: "90 minutes", mainImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&h=600&fit=crop", thumbs: ["https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=400&h=300&fit=crop"], description: "Our signature massage combines Swedish techniques with deep tissue work and gentle stretching to provide the ultimate relaxation experience.", benefits: ["Relieves muscle tension", "Improves flexibility", "Reduces stress & anxiety", "Enhances circulation", "Promotes better sleep", "Increases range of motion"] },
        { name: "Hilot Massage", price: "$75", duration: "75 minutes", mainImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db872?w=800&h=600&fit=crop", thumbs: ["https://images.unsplash.com/photo-1544161515-4ab6ce6db872?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop"], description: "Hilot is a traditional Filipino healing art that uses banana leaves, coconut oil, and therapeutic touch to restore balance to the body.", benefits: ["Traditional healing method", "Relieves body aches", "Restores energy balance", "Improves blood circulation", "Reduces muscle pain", "Promotes natural healing"] },
        { name: "Dry Massage", price: "$65", duration: "60 minutes", mainImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop", thumbs: ["https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1519823551278-64ac927ac4b1?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&h=300&fit=crop"], description: "Experience the benefits of massage without oils or lotions. This technique uses firm pressure and rhythmic movements over clothing.", benefits: ["No oils or lotions", "Can be done over clothing", "Relieves tension", "Improves circulation", "Quick and convenient", "Reduces stress"] },
        { name: "Oil Massage with Hot Stone", price: "$110", duration: "90 minutes", mainImage: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&h=600&fit=crop", thumbs: ["https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop"], description: "Combine the therapeutic benefits of aromatherapy oils with the deep warmth of heated basalt stones for an intensely relaxing experience.", benefits: ["Deep muscle relaxation", "Nourishes skin", "Relieves chronic pain", "Reduces inflammation", "Promotes deep sleep", "Calms nervous system"] },
        { name: "Herbal Massage", price: "$95", duration: "75 minutes", mainImage: "https://images.unsplash.com/photo-1519823551278-64ac927ac4b1?w=800&h=600&fit=crop", thumbs: ["https://images.unsplash.com/photo-1519823551278-64ac927ac4b1?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1544161515-4ab6ce6db872?w=400&h=300&fit=crop"], description: "Infused with natural herbs and botanical oils, this massage harnesses the healing power of nature to detoxify and rejuvenate.", benefits: ["Natural detoxification", "Anti-inflammatory properties", "Aromatherapy benefits", "Improves skin health", "Boosts immunity", "Relieves joint pain"] },
        { name: "Body Scrub with Massage", price: "$100", duration: "90 minutes", mainImage: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&h=600&fit=crop", thumbs: ["https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop"], description: "A luxurious two-in-one treatment that begins with an exfoliating body scrub, followed by a soothing massage for silky smooth skin.", benefits: ["Exfoliates dead skin", "Softens and smooths skin", "Improves skin texture", "Stimulates circulation", "Deep relaxation", "Detoxifies body"] }
    ];
    window.showService = function(index) {
        const service = services[index]; const display = document.getElementById('serviceDisplay');
        document.querySelectorAll('.service-item').forEach((item, i) => item.classList.toggle('active', i === index));
        display.style.opacity = '0.8';
        setTimeout(() => {
            document.getElementById('serviceName').textContent = service.name; document.getElementById('servicePrice').textContent = service.price; document.getElementById('serviceDuration').textContent = service.duration;
            const mainImg = document.getElementById('mainImage'); mainImg.style.opacity = '0'; setTimeout(() => { mainImg.src = service.mainImage; mainImg.style.opacity = '1'; }, 200);
            document.getElementById('serviceDescription').textContent = service.description;
            const benefitsList = document.getElementById('benefitsList'); benefitsList.innerHTML = ''; service.benefits.forEach(b => { const li = document.createElement('li'); li.textContent = b; benefitsList.appendChild(li); });
            const thumbImages = document.querySelectorAll('.service-thumb img'); service.thumbs.forEach((t, i) => { if (thumbImages[i]) thumbImages[i].src = t; });
            display.style.opacity = '1';
        }, 300);
    };
    document.querySelectorAll('.service-thumb').forEach(thumb => {
        thumb.addEventListener('click', function() {
            document.querySelectorAll('.service-thumb').forEach(t => t.classList.remove('active')); this.classList.add('active');
            const newSrc = this.querySelector('img').src.replace('w=400&h=300', 'w=800&h=600');
            const mainImg = document.getElementById('mainImage'); mainImg.style.opacity = '0'; setTimeout(() => { mainImg.src = newSrc; mainImg.style.opacity = '1'; }, 200);
        });
    });

    // 4. SCROLL ANIMATIONS & ACTIVE NAV LINK
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); }); }, { threshold: 0.15 });
    revealElements.forEach(el => revealObserver.observe(el));
    const sections = document.querySelectorAll('section'); const navLinks = document.querySelectorAll('.nav-links a.nav-link');
    const navObserver = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) { const id = entry.target.getAttribute('id'); navLinks.forEach(link => { link.classList.remove('active'); if (link.getAttribute('href') === `#${id}`) link.classList.add('active'); }); } }); }, { threshold: 0.3, rootMargin: "-100px 0px -40% 0px" });
    sections.forEach(section => navObserver.observe(section));
});