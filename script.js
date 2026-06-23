/**
 * THE PRIME — script.js
 * Senior Front-End Framework-less Multilingual System
 */

// قاموس الترجمة الكامل لتبديل اللغات فورياً بدون ريفريش
const translations = {
    en: {
        "nav-home": "Home", "nav-about": "Our Story", "nav-menu": "The Menu", "nav-book": "Book A Table",
        "hero-location": "— Abha, Saudi Arabia —",
        "hero-desc": "We select the finest dry-aged meats, masterfully grilled over natural embers, providing an unparalleled fine dining experience tailored to perfection.",
        "hero-btn-menu": "Explore Menu", "hero-btn-book": "Instant Booking",
        "about-badge": "Our Story", "about-established": "Est. Year",
        "about-title": "Culinary Passion & Pure Excellence",
        "about-desc": "At The Prime, we do not merely serve food; we craft an exquisite sensory experience. Sourcing world-class certified Wagyu and Black Angus, our meats undergo meticulous dry-aging processes within high-precision chambers to achieve optimal tenderness and deep, sophisticated flavors.",
        "feat-1-title": "100% Certified Cuts", "feat-1-desc": "Directly imported from global heritage ranches.",
        "feat-2-title": "Master Craftsmanship", "feat-2-desc": "Grilled over open embers with temperature precision.",
        "feat-3-title": "Artisanal Ingredients", "feat-3-desc": "Fresh, premium accompaniments sourced daily.",
        "stat-years": "Years of Distinction", "stat-guests": "Happy Guests", "stat-aging": "Max Dry Aging", "stat-rating": "Guest Rating",
        "menu-badge": "Chef's Selections", "menu-title": "The Culinary Canvas", "menu-subtitle": "Meticulously curated menu featuring premium cuts and exquisite pairings.",
        "tab-starters": "Starters", "tab-salads": "Salads", "tab-steaks": "Signature Steaks", "tab-drinks": "Beverages & Coffee",
        "menu-item-s1-title": "Wagyu Beef Sliders", "menu-item-s1-desc": "Three mini Wagyu patties served with caramelized onions, aged cheddar, and truffle aioli.",
        "menu-item-s2-title": "Roasted Bone Marrow", "menu-item-s2-desc": "Canoe-cut beef bone marrow crusty bread, herb salad, and sea salt flakes.",
        "menu-item-s3-title": "Truffle Parmesan Fries", "menu-item-s3-desc": "Hand-cut golden potatoes tossed in pure truffle oil, grated parmesan, and fresh rosemary.",
        "menu-item-sa1-title": "Prime Caesar Salad", "menu-item-sa1-desc": "Crisp romaine lettuce, house-made creamy garlic dressing, shaved parmesan, and sourdough croutons.",
        "menu-item-sa2-title": "Burrata & Heirloom Tomato", "menu-item-sa2-desc": "Fresh Italian Burrata cheese served with heirloom tomatoes, basil pesto, and aged balsamic glaze.",
        "menu-item-st1-title": "Wagyu Tenderloin (A5)", "menu-item-st1-desc": "The most tender cut available, served with artisanal herb butter and wood-fired seasonal vegetables.",
        "menu-item-st2-title": "Dry-Aged Tomahawk Steak", "menu-item-st2-desc": "A massive, richly marbled long-bone ribeye, dry-aged for 28 days for maximum richness. Perfect for sharing.",
        "menu-item-st3-title": "Black Angus Ribeye", "menu-item-st3-desc": "A classic cut with exceptional marbling, yielding a rich, juicy beef flavor grilled over high flames.",
        "menu-item-d1-title": "Smoked Vanilla Mocktail", "menu-item-d1-desc": "An elegant blend of fresh apple infusion, Madagascar vanilla pod extract, and cold oak smoke.",
        "menu-item-d2-title": "Pomegranate Mint Infusion", "menu-item-d2-desc": "Freshly squeezed local pomegranates muddled with organic mint and sparkling water.",
        "menu-item-d3-title": "V60 Specialty Coffee", "menu-item-d3-desc": "Single-origin premium beans precisely brewed, balancing natural acidity and rich chocolatey notes.",
        "test-badge": "Reviews", "test-title": "Guest Testimonials",
        "test-1-text": "\"An unforgettable fine dining experience. The Tomahawk was out of this world — unmatched tenderness and incredibly sophisticated ambiance.\"",
        "test-1-name": "Mohammed Al-Asiri", "test-1-city": "Abha",
        "test-2-text": "\"I have dined in major steak houses worldwide, but The Prime holds a unique spot. The Wagyu Tenderloin melted like butter, and the service was immaculate.\"",
        "test-2-name": "Sara Al-Qahtani", "test-2-city": "Khamis Mushait",
        "contact-badge": "Reservations", "contact-title": "We Look Forward To Welcoming You",
        "contact-desc": "Join us for an extraordinary culinary journey. Prior reservation is highly recommended to secure your preferred luxury table lounge.",
        "info-loc-label": "Location", "info-loc-val": "Al-Mahalah, Abha, Saudi Arabia",
        "info-phone-label": "Call Us", "info-hours-label": "Hours", "info-hours-val": "Daily: 6:00 PM – 12:00 AM",
        "form-title": "Reserve Your Table", "form-label-name": "Full Name", "form-label-email": "Email Address",
        "form-label-date": "Date", "form-label-guests": "Guests", "form-label-msg": "Special Notes (Optional)",
        "form-btn": "Confirm Reservation Request", "footer-desc": "The fine art of luxury steak in the heart of Abha.",
        "footer-h-links": "Quick Links", "footer-h-hours": "Operational Hours",
        "footer-days-1": "Saturday – Thursday", "footer-days-2": "Friday",
        "footer-copy": "All Rights Reserved © 2026 THE PRIME Steakhouse", "footer-craft": "Crafted with"
    },
    ar: {
        "nav-home": "الرئيسية", "nav-about": "قصتنا", "nav-menu": "قائمة الطعام", "nav-book": "احجز طاولتك",
        "hero-location": "— أبها، المملكة العربية السعودية —",
        "hero-desc": "نختار أجود قطع اللحم المعتقة بعناية فائقة، والمشوية باحترافية على الفحم الطبيعي، لنقدم لك تجربة طهي فاخرة لا مثيل لها.",
        "hero-btn-menu": "اكتشف القائمة", "hero-btn-book": "الحجز الفوري",
        "about-badge": "قصتنا", "about-established": "تأسس عام",
        "about-title": "شغف الجودة والتميز في كل قطعة",
        "about-desc": "في مطعم ذا برايم، لا نقدم مجرد طعام؛ بل نصنع تجربة حسية رائعة. نعتمد على لحوم واغيو وبلاك أنجوس الفاخرة عالمياً، ونقوم بتعتيقها في غرف خاصة مجهزة بدقة للوصول إلى أعلى درجات الطراوة والنكهة الغنية.",
        "feat-1-title": "لحوم معتمدة 100%", "feat-1-desc": "مستوردة مباشرة من أفضل المزارع العالمية العريقة.",
        "feat-2-title": "طهي على أيدي خبراء", "feat-2-desc": "نشوي على الفحم الحي وبدرجات حرارة مدروسة بدقة.",
        "feat-3-title": "مكونات طازجة يومياً", "feat-3-desc": "مقبلات وإضافات فاخرة نختارها بعناية كل صباح.",
        "stat-years": "سنوات من التميز", "stat-guests": "ضيف سعيد", "stat-aging": "أقصى مدة تعتيق", "stat-rating": "تقييم ضيوفنا",
        "menu-badge": "اختيارات الشيف", "menu-title": "لوحة المذاق الفريد", "menu-subtitle": "قائمة طعام منتقاة بعناية تجمع بين القطع الفاخرة والمكونات الاستثنائية.",
        "tab-starters": "المقبلات", "tab-salads": "السلطات", "tab-steaks": "الستيك المميز", "tab-drinks": "المشروبات والقهوة",
        "menu-item-s1-title": "سلايدرز لحم الواغيو", "menu-item-s1-desc": "ثلاث قطع ميني من لحم الواغيو تقدم مع البصل المكرمل، الجبن المعتق، وصوص الترافل الفاخر.",
        "menu-item-s2-title": "نخاع العظم المشوي", "menu-item-s2-desc": "نخاع عظم البقر المشوي يقدم مع الخبز المحمص المقرمش، سلطة الأعشاب، ورشات ملح البحر.",
        "menu-item-s3-title": "بطاطس بالترافل والبارميزان", "menu-item-s3-desc": "بطاطس ذهبية مقطعة يدوياً ومتبلة بزيت الترافل النقي، جبن البارميزان المبشور، والروزماري الطازج.",
        "menu-item-sa1-title": "سلطة سيزر الفاخرة", "menu-item-sa1-desc": "خس روماني مقرمش، صلصة الثوم الكريمية الخاصة بالمطعم، جبن البارميزان، وقطع الخبز المحمص.",
        "menu-item-sa2-title": "سلطة البوراتا والطماطم", "menu-item-sa2-desc": "جبن البوراتا الإيطالي الطازج يقدم مع الطماطم الكرزية، بيستو الريحان، وبلسميك معتق.",
        "menu-item-st1-title": "تندرلوين واغيو فاخر (A5)", "menu-item-st1-desc": "القطعة الأكثر طراوة على الإطلاق، تقدم مع زبدة الأعشاب المعتقة والخضار الموسمية المشوية.",
        "menu-item-st2-title": "ستيك توماهوك المعتق", "menu-item-st2-desc": "قطعة ريب آي ضخمة ذات ماربلينج ممتاز غني بالنكهة، معتقة لمدة 28 يوماً. مثالية للمشاركة.",
        "menu-item-st3-title": "ريب آي بلاك أنجوس", "menu-item-st3-desc": "قطعة كلاسيكية غنية بالعصارة والنكهة الأصلية، مشوية ببراعة على لهب الفحم العالي.",
        "menu-item-d1-title": "موكتيل الفانيليا المدخنة", "menu-item-d1-desc": "مزيج أنيق من مستخلص التفاح الطازج، فانيليا مدغشقر، ولمسة من دخان البلوط البارد.",
        "menu-item-d2-title": "منقوع الرمان والنعناع", "menu-item-d2-desc": "عصير الرمان المحلي الطازج الممزوج مع أوراق النعناع العضوي والمياه الفوارة.",
        "menu-item-d3-title": "قهوة مختصة V60", "menu-item-d3-desc": "أجود أنواع البن أحادي المصدر المحضر بدقة، ليوازن بين الحمضية الطبيعية والإيحاءات الغنية.",
        "test-badge": "التقييمات", "test-title": "آراء ضيوفنا",
        "test-1-text": "\"تجربة عشاء لا تُنسى. التوماهوك كان رائعاً جداً — طراوة لا توصف وأجواء راقية وساحرة تمثل الفخامة الحقيقية.\"",
        "test-1-name": "مهندس محمد العسيري", "test-1-city": "أبها",
        "test-2-text": "\"زرت مطاعم ستيك عالمية كثيرة، ولكن ذا برايم يتميز بنكهة خاصة جداً. التندرلوين يذوب ك الزبدة والخدمة مذهلة.\"",
        "test-2-name": "سارة القحطاني", "test-2-city": "خميس مشيط",
        "contact-badge": "الحجوزات", "contact-title": "يسعدنا استقبالكم",
        "contact-desc": "انضم إلينا في رحلة تذوق استثنائية. نوصي بالحجز المسبق لضمان توفر طاولتك المفضلة في صالاتنا الراقية.",
        "info-loc-label": "موقعنا", "info-loc-val": "المحالة، أبها، المملكة العربية السعودية",
        "info-phone-label": "اتصل بنا", "info-hours-label": "أوقات العمل", "info-hours-val": "يومياً: ٦:٠٠ مساءً – ١٢:٠٠ منتصف الليل",
        "form-title": "طلب حجز طاولة", "form-label-name": "الاسم الكريم", "form-label-email": "البريد الإلكتروني",
        "form-label-date": "التاريخ", "form-label-guests": "عدد الأفراد", "form-label-msg": "ملاحظات خاصة (اختياري)",
        "form-btn": "تأكيد إرسال طلب الحجز", "footer-desc": "فن الستيك الفاخر والمشوي بعناية في قلب مدينة أبها.",
        "footer-h-links": "روابط سريعة", "footer-h-hours": "ساعات العمل",
        "footer-days-1": "السبت – الخميس", "footer-days-2": "الجمعة",
        "footer-copy": "جميع الحقوق محفوظة © 2026 مطعم ذا برايم ستيك هاوس", "footer-craft": "صُنع بكل حب في"
    }
};

document.addEventListener('DOMContentLoaded', () => {

    /* ================================================
       1. MULTILINGUAL ENGINE (نظام التحكم بالترجمة)
       ================================================ */
    const langToggle = document.getElementById('langToggle');
    const langText = langToggle.querySelector('.lang-text');
    const heroTitle = document.getElementById('heroTitle');
    let currentLang = 'en';

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        
        // تعديل اتجاه ولغة الصفحة الرئيسية
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        document.body.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
        
        // تعديل نص زر التغيير
        langText.textContent = currentLang === 'en' ? 'العربية' : 'English';

        // ترجمة العناصر التي تحمل المعرّف التلقائي
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[currentLang][key]) {
                element.textContent = translations[currentLang][key];
            }
        });

        // تخصيص عنوان الهيرو للحفاظ على وسم الـ em الجمالي
        if (currentLang === 'ar') {
            heroTitle.innerHTML = 'فن شواء<br><em>الستيك الفاخر</em>';
            document.getElementById('name').placeholder = 'أدخل اسمك الكامل';
            document.getElementById('email').placeholder = 'name@example.com';
            document.getElementById('message').placeholder = 'مثال: مناسبة خاصة، طاولة بجانب النافذة...';
        } else {
            heroTitle.innerHTML = 'The Art of<br><em>Luxury Steak</em>';
            document.getElementById('name').placeholder = 'Enter your full name';
            document.getElementById('email').placeholder = 'name@example.com';
            document.getElementById('message').placeholder = 'e.g., Birthday celebration, window seat...';
        }
    });

    /* ================================================
       2. REAL RESTAURANT MENU TABS SYSTEM (تبديل المنيو)
       ================================================ */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.menu-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    /* ================================================
       3. MOBILE MENU TOGGLE (قائمة الجوال)
       ================================================ */
    const menuToggle  = document.getElementById('menuToggle');
    const navMenu     = document.getElementById('navMenu');
    const navLinks    = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
                document.body.style.overflow = '';
            }
        });
    });

    /* ================================================
       4. HEADER SCROLL EFFECT
       ================================================ */
    const mainHeader = document.getElementById('mainHeader');
    const handleScroll = () => {
        mainHeader.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ================================================
       5. COUNTER ANIMATION — العدادات للإحصائيات
       ================================================ */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    const animateCounter = (el, target, duration = 2000) => {
        const startTime = performance.now();
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(2, -10 * progress);
            const current = Math.floor(eased * target);

            el.textContent = target >= 1000 ? current.toLocaleString() : current;

            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target >= 1000 ? target.toLocaleString() : target;
        };
        requestAnimationFrame(update);
    };

    if ('IntersectionObserver' in window && statNumbers.length) {
        const statsSection = document.getElementById('stats');
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    statNumbers.forEach(numEl => {
                        const target = parseInt(numEl.dataset.target, 10);
                        if (!isNaN(target)) animateCounter(numEl, target);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        if (statsSection) statsObserver.observe(statsSection);
    }

    /* ================================================
       6. SCROLL REVEAL ANIMATIONS
       ================================================ */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    /* ================================================
       7. BACK TO TOP BUTTON
       ================================================ */
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ================================================
       8. FORM VALIDATION (التحقق الآمن لحماية الفورم)
       ================================================ */
    const bookingForm = document.getElementById('bookingForm');
    const formResponse = document.getElementById('formResponse');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            const nameVal = document.getElementById('name').value.trim();
            const emailVal = document.getElementById('email').value.trim();

            if (nameVal.length < 3) {
                e.preventDefault();
                formResponse.textContent = currentLang === 'en' ? 'Name must be at least 3 characters.' : 'يرجى إدخال اسم لا يقل عن 3 أحرف.';
                formResponse.className = 'form-response error';
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                e.preventDefault();
                formResponse.textContent = currentLang === 'en' ? 'Please enter a valid email.' : 'يرجى إدخال بريد إلكتروني صحيح.';
                formResponse.className = 'form-response error';
                return;
            }

            formResponse.textContent = currentLang === 'en' ? '✓ Processing your secure reservation request...' : '✓ جاري معالجة طلب الحجز الخاص بك بأمان...';
            formResponse.className = 'form-response success';
        });
    }

    // تعيين الحد الأدنى للتاريخ ليكون اليوم تلقائياً
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }
});