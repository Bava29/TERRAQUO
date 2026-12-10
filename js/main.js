
// Restore direction before Swiper and other direction-aware widgets initialize.
const savedInitialDirection = localStorage.getItem("terraquo-direction");
document.documentElement.setAttribute(
    "dir",
    savedInitialDirection === "rtl" ? "rtl" : "ltr"
);
document.documentElement.classList.toggle(
    "rtl-mode",
    savedInitialDirection === "rtl"
);

document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // LUCIDE ICONS
    // ==============================

    if (window.lucide) {
        lucide.createIcons();
    }


    // ==============================
    // ELEMENTS
    // ==============================

    const menuToggle = document.getElementById("tqMenuToggle");
    const mobilePanel = document.getElementById("tqMobilePanel");

    const darkToggle = document.getElementById("tqDarkToggle");
    const mobileDarkToggle = document.getElementById("tqMobileDarkToggle");

    const rtlToggle = document.getElementById("tqRtlToggle");
    const mobileRtlToggle = document.getElementById("tqMobileRtlToggle");

    const html = document.documentElement;

    // ==============================
    // MENU TOGGLE
    // ==============================

    function closeMobileMenu() {

        menuToggle.classList.remove("active");
        mobilePanel.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");

        document.querySelectorAll(".tq-mobile-dropdown").forEach(dropdown => {
            dropdown.classList.remove("open");

            const button = dropdown.querySelector(".tq-mobile-dropdown-toggle");

            if (button) {
                button.setAttribute("aria-expanded", "false");
            }
        });

    }


    menuToggle.addEventListener("click", function () {

        const isOpen = mobilePanel.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });


    // Close menu when clicking navigation links

    document.querySelectorAll(".tq-mobile-nav-list a").forEach(link => {

        link.addEventListener("click", function () {
            closeMobileMenu();
        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !menuToggle.contains(event.target) &&
            !mobilePanel.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });


    // Close menu with Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });


    // Close mobile menu when switching to desktop

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {
            closeMobileMenu();
        }

    });


    // ==============================
    // MOBILE PRODUCT DROPDOWN
    // ==============================

    document.querySelectorAll(".tq-mobile-dropdown-toggle").forEach(button => {

        button.addEventListener("click", function () {

            const parent = this.closest(".tq-mobile-dropdown");

            const isOpen = parent.classList.toggle("open");

            this.setAttribute("aria-expanded", isOpen);

        });

    });


    // ==============================
    // DARK MODE
    // ==============================

    function setDarkMode(enabled) {

        html.classList.toggle("dark-mode", enabled);

        localStorage.setItem(
            "terraquo-theme",
            enabled ? "dark" : "light"
        );

    }


    // Load saved theme

    const savedTheme = localStorage.getItem("terraquo-theme");

    setDarkMode(savedTheme === "dark");


    // Desktop and mobile dark mode buttons

    function toggleDarkMode() {

        const isDark = html.classList.contains("dark-mode");

        setDarkMode(!isDark);

    }


    darkToggle.addEventListener("click", toggleDarkMode);

    mobileDarkToggle.addEventListener("click", toggleDarkMode);


    // ==============================
    // RTL MODE
    // ==============================

    function setRTL(enabled) {

        html.setAttribute("dir", enabled ? "rtl" : "ltr");

        html.classList.toggle("rtl-mode", enabled);

        // Keep Swiper's internal direction in sync with the page toggle.
        if (tqHeroSlider) {
            tqHeroSlider.changeLanguageDirection(enabled ? "rtl" : "ltr");
            tqHeroSlider.update();
        }

        html.dispatchEvent(new CustomEvent("terraquo:directionchange", {
            detail: { direction: enabled ? "rtl" : "ltr" }
        }));

        localStorage.setItem(
            "terraquo-direction",
            enabled ? "rtl" : "ltr"
        );

    }


    // Desktop and mobile RTL buttons

    function toggleRTL() {

        const isRTL = html.getAttribute("dir") === "rtl";

        setRTL(!isRTL);

    }


    rtlToggle.addEventListener("click", toggleRTL);

    mobileRtlToggle.addEventListener("click", toggleRTL);


});

/* =====================================
   TERRAQUO HERO SLIDER
===================================== */

const heroSliderElement = document.querySelector(".tq-hero-slider");
const tqHeroSlider = heroSliderElement ? new Swiper(heroSliderElement, {

    loop: true,

    speed: 900,

    effect: "fade",

    fadeEffect: {
        crossFade: true
    },

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    },

    navigation: {
        nextEl: ".tq-hero-next",
        prevEl: ".tq-hero-prev"
    },

    pagination: {
        el: ".tq-hero-pagination",
        clickable: true
    }

}) : null;


/* LUCIDE ICONS */

if (window.lucide) {
    lucide.createIcons();
}

/* =====================================
   FEATURED COLLECTION FILTER
===================================== */

const tqFilterButtons = document.querySelectorAll(".tq-filter-btn");

const tqCollectionCards = document.querySelectorAll(
    ".tq-collection-card"
);

tqFilterButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const selectedFilter = this.dataset.filter;

        // Update active filter button
        tqFilterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Filter collection cards
        tqCollectionCards.forEach((card) => {

            const cardCategory = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === cardCategory
            ) {
                card.classList.remove("tq-filter-hidden");
            } else {
                card.classList.add("tq-filter-hidden");
            }

        });

    });

});

/* =====================================
   TERRAQUO VISUALIZER GALLERY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const comparison = document.getElementById(
        "tqVisualizerComparison"
    );

    const beforeImage = document.getElementById(
        "tqBeforeImage"
    );

    const afterImage = document.getElementById(
        "tqAfterImage"
    );

    const afterWrap = document.getElementById(
        "tqAfterImageWrap"
    );

    const handle = document.getElementById(
        "tqVisualizerHandle"
    );

    const range = document.getElementById(
        "tqVisualizerRange"
    );

    const categoryButtons = document.querySelectorAll(
        ".tq-visualizer-category"
    );


    if (
        !comparison ||
        !beforeImage ||
        !afterImage ||
        !afterWrap ||
        !handle ||
        !range
    ) {
        return;
    }


    /* BEFORE / AFTER POSITION */

    function updateComparison(value) {

        const position = Math.min(
            100,
            Math.max(0, Number(value))
        );

        afterWrap.style.clipPath =
            `inset(0 0 0 ${position}%)`;

        handle.style.left = `${position}%`;

    }

    range.addEventListener("input", function () {

        updateComparison(this.value);

    });

    updateComparison(range.value);


    /* ROOM CATEGORY SWITCH */

    categoryButtons.forEach((button) => {

        button.addEventListener("click", function () {

            const beforeSrc = this.dataset.before;
            const afterSrc = this.dataset.after;

            if (!beforeSrc || !afterSrc) return;


            // Active category
            categoryButtons.forEach((item) => {
                item.classList.remove("active");
            });

            this.classList.add("active");


            // Change comparison images
            beforeImage.src = beforeSrc;
            afterImage.src = afterSrc;


            // Reset slider position
            range.value = 50;
            updateComparison(50);

        });

    });

});

/* =====================================
   TERRAQUO TESTIMONIAL SLIDER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(
        ".tq-testimonial-slider"
    );

    if (!slider) return;

    const track = slider.querySelector(
        ".tq-testimonial-track"
    );

    const cards = Array.from(
        track.querySelectorAll(".tq-testimonial-card")
    );

    const prevBtn = slider.querySelector(
        ".tq-testimonial-prev"
    );

    const nextBtn = slider.querySelector(
        ".tq-testimonial-next"
    );

    const dotsContainer = document.querySelector(
        ".tq-testimonial-dots"
    );

    const dots = Array.from(
        dotsContainer.querySelectorAll(".tq-testimonial-dot")
    );

    let currentIndex = 0;


    // Number of cards visible at once
    function getVisibleCards() {
        return window.matchMedia("(min-width: 901px) and (max-width: 1024px)").matches
            ? 2
            : 3;
    }

    function getSlideStep() {
        return getVisibleCards() === 2 ? 2 : 1;
    }


    // Maximum slide position
    function getMaxIndex() {
        return Math.max(
            0,
            Math.ceil((cards.length - getVisibleCards()) / getSlideStep())
        );
    }


    // Update slider
    function updateSlider() {

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        const cardWidth = cards[0].getBoundingClientRect().width;

        const offset = currentIndex * getSlideStep() * (cardWidth + gap);

        const isRTL =
            document.documentElement.dir === "rtl";

        track.style.transform = isRTL
            ? `translateX(${offset}px)`
            : `translateX(-${offset}px)`;


        // Active pagination
        dots.forEach((dot, index) => {
            dot.classList.toggle(
                "active",
                index === currentIndex
            );
        });


        // Arrow states
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= getMaxIndex();

    }


    // Next slide
    nextBtn.addEventListener("click", function () {

        if (currentIndex < getMaxIndex()) {
            currentIndex++;
            updateSlider();
        }

    });


    // Previous slide
    prevBtn.addEventListener("click", function () {

        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }

    });


    // Pagination click
    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {

            currentIndex = Math.min(
                index,
                getMaxIndex()
            );

            updateSlider();

        });

    });


    // Update when window size changes
    window.addEventListener("resize", updateSlider);
    document.documentElement.addEventListener("terraquo:directionchange", updateSlider);

    updateSlider();

});

/* =====================================
   TERRAQUO HOME 2 HERO SLIDER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".tq-home2-hero");

    if (!hero) return;

    const slides = hero.querySelectorAll(".tq-home2-slide");
    const dots = hero.querySelectorAll(".tq-home2-dot");

    const prevBtn = hero.querySelector(".tq-home2-prev");
    const nextBtn = hero.querySelector(".tq-home2-next");

    let currentSlide = 0;
    let autoSlide;

    const slideDuration = 5000;


    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

    }


    function nextSlide() {
        showSlide(currentSlide + 1);
    }


    function prevSlide() {
        showSlide(currentSlide - 1);
    }


    function startAutoSlide() {
        stopAutoSlide();

        autoSlide = setInterval(function () {
            nextSlide();
        }, slideDuration);
    }


    function stopAutoSlide() {
        clearInterval(autoSlide);
    }


    nextBtn.addEventListener("click", function () {
        nextSlide();
        startAutoSlide();
    });


    prevBtn.addEventListener("click", function () {
        prevSlide();
        startAutoSlide();
    });


    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {
            showSlide(index);
            startAutoSlide();
        });

    });


    hero.addEventListener("mouseenter", stopAutoSlide);
    hero.addEventListener("mouseleave", startAutoSlide);


    showSlide(0);
    startAutoSlide();

});

/* =====================================
   HOME 2 - COLLECTION FILTER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(
        ".tq-h2-filter-btn"
    );

    const collectionCards = document.querySelectorAll(
        ".tq-h2-collection-card"
    );

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter = this.dataset.filter;

            // Active button
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");


            // Filter cards
            collectionCards.forEach(function (card) {

                const categories = card.dataset.category.split(" ");

                if (
                    selectedFilter === "all" ||
                    categories.includes(selectedFilter)
                ) {
                    card.classList.remove("is-hidden");
                } else {
                    card.classList.add("is-hidden");
                }

            });

        });

    });

});

// CONTACT FORM VALIDATION

const tqContactForm = document.getElementById("tqContactForm");

if (tqContactForm) {
    tqContactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!tqContactForm.checkValidity()) {
            tqContactForm.reportValidity();
            return;
        }

        const status = document.getElementById("tqFormStatus");

        status.textContent =
            "Thank you! Your message has been received.";

        tqContactForm.reset();
    });
}


/* =========================================
   TERRAQUO - INTERACTIVE ROOM EXPLORER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const roomData = {

        bathroom: {
            title: "Bathroom Collections",
            description: "Stylish tiles and premium sanitaryware for modern, functional bathrooms.",
            features: ["Water Resistant", "Easy to Maintain", "Long Lasting"],
            button: "Explore Bathroom Collection",
            link: "products.html?room=bathroom",

            images: [
                "images/room-bathroom-main.jpg",
                "images/room-bathroom-shower.jpg",
                "images/room-bathroom-toilet.jpg",
                "images/room-bathroom-floor.jpg"
            ],

            hotspots: [
                {
                    x: 30, y: 36,
                    name: "Wall Tiles",
                    finish: "Marble Beige",
                    size: "600 × 1200 mm"
                },
                {
                    x: 63, y: 43,
                    name: "Shower Fittings",
                    finish: "Brushed Bronze",
                    size: "Wall Mounted"
                },
                {
                    x: 37, y: 68,
                    name: "Designer Vanity Basin",
                    finish: "Gloss White",
                    size: "Countertop"
                },
                {
                    x: 55, y: 84,
                    name: "Floor Tiles",
                    finish: "Natural Stone",
                    size: "600 × 600 mm"
                }
            ]
        },

        kitchen: {
            title: "Kitchen Collections",
            description: "Beautiful and practical surface solutions for contemporary kitchens.",
            features: ["Stain Resistant", "Easy to Clean", "Durable Finish"],
            button: "Explore Kitchen Collection",
            link: "products.html?room=kitchen",

            images: [
                "images/room-kitchen-main.jpg",
                "images/room-kitchen-counter.jpg",
                "images/room-kitchen-wall.jpg",
                "images/room-kitchen-floor.jpg"
            ],

            hotspots: [
                {
                    x: 30, y: 35,
                    name: "Kitchen Wall Tiles",
                    finish: "Glossy Marble",
                    size: "300 × 600 mm"
                },
                {
                    x: 65, y: 45,
                    name: "Countertop Surface",
                    finish: "Quartz Look",
                    size: "Custom Size"
                },
                {
                    x: 42, y: 68,
                    name: "Kitchen Backsplash",
                    finish: "Textured Beige",
                    size: "300 × 600 mm"
                },
                {
                    x: 70, y: 84,
                    name: "Kitchen Floor Tiles",
                    finish: "Matte Finish",
                    size: "600 × 600 mm"
                }
            ]
        },

        living: {
            title: "Living Room Collections",
            description: "Create welcoming living spaces with elegant and timeless tile designs.",
            features: ["Elegant Designs", "Premium Finish", "Easy Maintenance"],
            button: "Explore Living Room Collection",
            link: "products.html?room=living",

            images: [
                "images/room-living-main.jpg",
                "images/room-living-floor.jpg",
                "images/room-living-wall.jpg",
                "images/room-living-detail.jpg"
            ],

            hotspots: [
                {
                    x: 30, y: 38,
                    name: "Feature Wall Tiles",
                    finish: "Stone Texture",
                    size: "600 × 1200 mm"
                },
                {
                    x: 65, y: 43,
                    name: "Living Room Floor",
                    finish: "Polished Marble",
                    size: "1200 × 1200 mm"
                },
                {
                    x: 42, y: 70,
                    name: "Decorative Tiles",
                    finish: "Natural Beige",
                    size: "Custom Design"
                },
                {
                    x: 72, y: 83,
                    name: "Large Format Tiles",
                    finish: "Gloss Finish",
                    size: "800 × 1600 mm"
                }
            ]
        },

        bedroom: {
            title: "Bedroom Collections",
            description: "Bring warmth and comfort to your personal space with calming surface designs.",
            features: ["Warm Textures", "Timeless Style", "Premium Quality"],
            button: "Explore Bedroom Collection",
            link: "products.html?room=bedroom",

            images: [
                "images/room-bedroom-main.jpg",
                "images/room-bedroom-floor.jpg",
                "images/room-bedroom-wall.jpg",
                "images/room-bedroom-detail.jpg"
            ],

            hotspots: [
                {
                    x: 28, y: 38,
                    name: "Bedroom Wall Tiles",
                    finish: "Soft Stone",
                    size: "600 × 1200 mm"
                },
                {
                    x: 67, y: 45,
                    name: "Decorative Wall Surface",
                    finish: "Wood Texture",
                    size: "Custom Size"
                },
                {
                    x: 40, y: 68,
                    name: "Bedroom Floor Tiles",
                    finish: "Matte Beige",
                    size: "600 × 600 mm"
                },
                {
                    x: 70, y: 83,
                    name: "Premium Floor Collection",
                    finish: "Natural Finish",
                    size: "800 × 800 mm"
                }
            ]
        },

        outdoor: {
            title: "Outdoor Collections",
            description: "Explore durable and stylish surfaces designed for patios, balconies and open spaces.",
            features: ["Weather Resistant", "Anti-Slip Options", "Strong Surfaces"],
            button: "Explore Outdoor Collection",
            link: "products.html?room=outdoor",

            images: [
                "images/room-outdoor-main.jpg",
                "images/room-outdoor-patio.jpg",
                "images/room-outdoor-floor.jpg",
                "images/room-outdoor-garden.jpg"
            ],

            hotspots: [
                {
                    x: 30, y: 38,
                    name: "Outdoor Wall Tiles",
                    finish: "Natural Stone",
                    size: "300 × 600 mm"
                },
                {
                    x: 65, y: 43,
                    name: "Patio Floor Tiles",
                    finish: "Anti-Slip Matte",
                    size: "600 × 600 mm"
                },
                {
                    x: 40, y: 68,
                    name: "Garden Path Tiles",
                    finish: "Stone Texture",
                    size: "400 × 400 mm"
                },
                {
                    x: 70, y: 83,
                    name: "Exterior Floor Collection",
                    finish: "Rustic Finish",
                    size: "600 × 600 mm"
                }
            ]
        }

    };

    const tabs = document.querySelectorAll(".tq-room-tab");
    const heroImage = document.getElementById("tqRoomHeroImage");
    const hotspotsContainer = document.getElementById("tqRoomHotspots");
    const thumbnailsContainer = document.getElementById("tqRoomThumbnails");

    const title = document.getElementById("tqSelectedRoomTitle");
    const description = document.getElementById("tqSelectedRoomDescription");

    const featureOne = document.getElementById("tqFeatureOne");
    const featureTwo = document.getElementById("tqFeatureTwo");
    const featureThree = document.getElementById("tqFeatureThree");

    const exploreLink = document.getElementById("tqRoomExploreLink");
    const buttonText = document.getElementById("tqRoomButtonText");

    const tooltip = document.getElementById("tqRoomProductTooltip");
    const tooltipName = document.getElementById("tqTooltipName");
    const tooltipFinish = document.getElementById("tqTooltipFinish");
    const tooltipSize = document.getElementById("tqTooltipSize");
    const tooltipClose = document.getElementById("tqTooltipClose");

    const prevButton = document.getElementById("tqRoomGalleryPrev");
    const nextButton = document.getElementById("tqRoomGalleryNext");

    let selectedRoom = "bathroom";
    let selectedImage = 0;

    /* CLOSE PRODUCT TOOLTIP */

    function closeTooltip() {
        tooltip.classList.remove("show");

        document.querySelectorAll(".tq-room-hotspot").forEach(hotspot => {
            hotspot.classList.remove("active");
        });
    }

    tooltipClose.addEventListener("click", closeTooltip);

    /* CREATE HOTSPOTS */

    function renderHotspots(room) {

        hotspotsContainer.innerHTML = "";

        room.hotspots.forEach((product, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "tq-room-hotspot";
            button.style.setProperty("--hotspot-x", product.x + "%");
            button.style.setProperty("--hotspot-y", product.y + "%");
            button.textContent = "+";
            button.setAttribute("aria-label", "View " + product.name);

            button.addEventListener("click", function () {

                closeTooltip();

                button.classList.add("active");

                tooltipName.textContent = product.name;
                tooltipFinish.textContent = product.finish;
                tooltipSize.textContent = product.size;

                tooltip.classList.add("show");
            });

            hotspotsContainer.appendChild(button);

        });

    }

    /* CREATE THUMBNAILS */

    function renderThumbnails(room) {

        thumbnailsContainer.innerHTML = "";

        room.images.forEach((image, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "tq-room-thumbnail";

            if (index === 0) {
                button.classList.add("active");
            }

            button.setAttribute("aria-label", "View image " + (index + 1));

            const img = document.createElement("img");
            img.src = image;
            img.alt = selectedRoom + " interior view " + (index + 1);

            button.appendChild(img);

            button.addEventListener("click", function () {
                showImage(index);
            });

            thumbnailsContainer.appendChild(button);

        });

    }

    /* SHOW SELECTED IMAGE */

    function showImage(index) {

        const room = roomData[selectedRoom];

        selectedImage = Math.max(
            0,
            Math.min(index, room.images.length - 1)
        );

        heroImage.style.opacity = "0";

        window.setTimeout(() => {

            heroImage.src = room.images[selectedImage];

            heroImage.onload = function () {
                heroImage.style.opacity = "1";
            };

            // Handles already cached images
            if (heroImage.complete) {
                heroImage.style.opacity = "1";
            }

        }, 180);

        document.querySelectorAll(".tq-room-thumbnail").forEach(
            (thumbnail, i) => {
                thumbnail.classList.toggle(
                    "active",
                    i === selectedImage
                );
            }
        );

        closeTooltip();
    }

    /* CHANGE ROOM */

    function selectRoom(roomName) {

        const room = roomData[roomName];

        if (!room) return;

        selectedRoom = roomName;
        selectedImage = 0;

        tabs.forEach(tab => {
            tab.classList.toggle(
                "active",
                tab.dataset.room === roomName
            );
        });

        title.textContent = room.title;
        description.textContent = room.description;

        featureOne.textContent = room.features[0];
        featureTwo.textContent = room.features[1];
        featureThree.textContent = room.features[2];

        buttonText.textContent = room.button;
        exploreLink.href = room.link;

        renderThumbnails(room);
        renderHotspots(room);
        showImage(0);
    }

    /* ROOM TAB EVENTS */

    tabs.forEach(tab => {

        tab.addEventListener("click", function () {

            selectRoom(this.dataset.room);

        });

    });

    /* GALLERY ARROWS */

    prevButton.addEventListener("click", function () {

        const room = roomData[selectedRoom];

        const nextIndex =
            (selectedImage - 1 + room.images.length) %
            room.images.length;

        showImage(nextIndex);

    });

    nextButton.addEventListener("click", function () {

        const room = roomData[selectedRoom];

        const nextIndex =
            (selectedImage + 1) % room.images.length;

        showImage(nextIndex);

    });

    /* INITIALIZE */

    selectRoom("bathroom");

});


/* =====================================
   TRENDING COLLECTION SLIDER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(".tq-featured-slider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".tq-featured-slide");
    const dots = slider.querySelectorAll(".tq-featured-dot");

    const prevBtn = slider.querySelector(".tq-featured-prev");
    const nextBtn = slider.querySelector(".tq-featured-next");

    let currentSlide = 0;
    let autoSlide;

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

        if (window.lucide) {
            lucide.createIcons();
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlide = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    nextBtn.addEventListener("click", function () {
        nextSlide();
        startAutoSlide();
    });

    prevBtn.addEventListener("click", function () {
        prevSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {
            showSlide(index);
            startAutoSlide();
        });

    });

    slider.addEventListener("mouseenter", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);

    showSlide(0);
    startAutoSlide();

});


/* =========================================
   FEATURED PRODUCTS - FILTER + CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".tq-featured-products");

    if (!section) return;

    const track = section.querySelector(".tq-products-track");
    const viewport = section.querySelector(".tq-products-viewport");
    const cards = Array.from(section.querySelectorAll(".tq-product-card"));
    const filterButtons = section.querySelectorAll(".tq-filter-btn");
    const pagination = section.querySelector(".tq-products-pagination");

    const getVisibleCount = () => {
        if (window.matchMedia("(max-width: 480px)").matches) return 2;
        if (window.matchMedia("(min-width: 600px) and (max-width: 900px)").matches) return 3;
        return 4;
    };

    let visibleCount = getVisibleCount();
    let currentPage = 0;
    let visibleCards = [...cards];

    function getPageCount() {
        return Math.max(1, Math.ceil(visibleCards.length / visibleCount));
    }

    function getStepSize() {
        if (!visibleCards.length) return 0;

        const cardWidth = visibleCards[0].getBoundingClientRect().width;
        const trackStyles = window.getComputedStyle(track);
        const gap = parseFloat(trackStyles.columnGap) || 0;

        return cardWidth + gap;
    }

    function renderPagination() {

        pagination.innerHTML = "";

        const pageCount = getPageCount();

        for (let i = 0; i < pageCount; i++) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "tq-products-page-dot";
            dot.setAttribute("aria-label", "Show product page " + (i + 1));

            dot.addEventListener("click", function () {
                currentPage = i;
                updateCarousel();
            });

            pagination.appendChild(dot);
        }
    }

    function updateCarousel() {

        const pageCount = getPageCount();

        currentPage = Math.max(0, Math.min(currentPage, pageCount - 1));

        const offset = currentPage * visibleCount * getStepSize();

        const isRTL = document.documentElement.getAttribute("dir") === "rtl";
        const direction = isRTL ? 1 : -1;

        track.style.transform = `translateX(${offset * direction}px)`;

        const dots = pagination.querySelectorAll(".tq-products-page-dot");

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentPage);
        });

    }

    function applyFilter(category) {

        cards.forEach(card => {

            const matches =
                category === "all" ||
                card.dataset.category === category;

            card.hidden = !matches;

        });

        visibleCards = cards.filter(card => !card.hidden);

        currentPage = 0;

        renderPagination();
        updateCarousel();
    }


    /* CATEGORY FILTER */

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            applyFilter(this.dataset.filter);

        });

    });


    /* WISHLIST */

    section.querySelectorAll(".tq-wishlist-btn").forEach(button => {

        button.addEventListener("click", function () {

            const isActive = this.classList.toggle("active");

            this.setAttribute("aria-pressed", String(isActive));

            const icon = this.querySelector("svg");

            if (icon) {
                icon.style.fill = isActive ? "currentColor" : "none";
            }

        });

    });


    /* INITIALISE */

    applyFilter("all");

    window.addEventListener("resize", function () {
        const nextVisibleCount = getVisibleCount();

        if (nextVisibleCount !== visibleCount) {
            visibleCount = nextVisibleCount;
            currentPage = 0;
            renderPagination();
        }

        updateCarousel();
    });
    document.documentElement.addEventListener("terraquo:directionchange", updateCarousel);

    if (window.lucide) {
        lucide.createIcons();
    }

});


/* =========================================
   POPULAR SIZES - INTERACTIVE SELECTOR
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".tq-size-guide");

    if (!section) return;

    const categoryButtons = section.querySelectorAll(".tq-size-category");
    const optionsContainer = section.querySelector("#tqSizeOptions");

    const categoryTitle = section.querySelector("#tqSizeCategoryTitle");
    const categoryDescription = section.querySelector("#tqSizeCategoryDescription");

    const selectedSize = section.querySelector("#tqSelectedSize");
    const selectedDescription = section.querySelector("#tqSelectedDescription");
    const selectedCategory = section.querySelector("#tqSelectedCategory");
    const selectedFinishes = section.querySelector("#tqSelectedFinishes");
    const selectedUsage = section.querySelector("#tqSelectedUsage");

    const shape = section.querySelector("#tqSizeShape");
    const shapeLabel = section.querySelector("#tqSizeShapeLabel");
    const widthLabel = section.querySelector("#tqSizeWidthLabel");
    const heightLabel = section.querySelector("#tqSizeHeightLabel");

    const enquiryLink = section.querySelector("#tqSizeEnquiry");

    const sizeData = {

        floor: {
            title: "Floor Tile Sizes",
            description: "Versatile sizes for elegant and functional flooring.",
            items: [
                {
                    size: "600 × 600",
                    type: "Square",
                    description: "A versatile square format suitable for contemporary residential and commercial floors.",
                    finishes: "Matte, Glossy",
                    usage: "Living Room, Bedroom"
                },
                {
                    size: "600 × 1200",
                    type: "Rectangle",
                    description: "An elongated format that creates a spacious and seamless flooring appearance.",
                    finishes: "Glossy, Matte, Satin",
                    usage: "Living Room, Hallway"
                },
                {
                    size: "800 × 800",
                    type: "Square",
                    description: "A larger square format ideal for open spaces and modern interiors.",
                    finishes: "Matte, Polished",
                    usage: "Living Room, Commercial"
                },
                {
                    size: "800 × 1600",
                    type: "Large Rectangle",
                    description: "A large-format option that gives interiors a refined and continuous appearance.",
                    finishes: "Polished, Matte",
                    usage: "Premium Living Spaces"
                }
            ]
        },

        wall: {
            title: "Wall Tile Sizes",
            description: "Decorative and functional dimensions for beautiful wall surfaces.",
            items: [
                {
                    size: "300 × 450",
                    type: "Rectangle",
                    description: "A compact wall tile format suitable for smaller wall areas.",
                    finishes: "Glossy, Satin",
                    usage: "Bathroom, Kitchen"
                },
                {
                    size: "300 × 600",
                    type: "Rectangle",
                    description: "A popular wall tile format for clean and balanced interior layouts.",
                    finishes: "Glossy, Matte, Textured",
                    usage: "Bathroom, Kitchen"
                },
                {
                    size: "600 × 600",
                    type: "Square",
                    description: "A square wall format for coordinated and contemporary surface designs.",
                    finishes: "Glossy, Matte",
                    usage: "Feature Walls, Interiors"
                },
                {
                    size: "600 × 1200",
                    type: "Large Rectangle",
                    description: "A large wall format that creates a sophisticated and spacious look.",
                    finishes: "Glossy, Matte, Carving",
                    usage: "Feature Walls, Bathrooms"
                }
            ]
        },

        outdoor: {
            title: "Outdoor Tile Sizes",
            description: "Practical formats for patios, balconies and exterior spaces.",
            items: [
                {
                    size: "300 × 300",
                    type: "Square",
                    description: "A compact format suitable for smaller outdoor areas and utility spaces.",
                    finishes: "Anti-Skid, Matte",
                    usage: "Balcony, Utility"
                },
                {
                    size: "400 × 400",
                    type: "Square",
                    description: "A versatile outdoor size for practical and balanced floor layouts.",
                    finishes: "Matt, Anti-Skid",
                    usage: "Balcony, Terrace"
                },
                {
                    size: "600 × 600",
                    type: "Square",
                    description: "A popular format for spacious patios and exterior flooring.",
                    finishes: "Outdoor Matte, Anti-Skid",
                    usage: "Patio, Garden"
                },
                {
                    size: "600 × 1200",
                    type: "Rectangle",
                    description: "An elongated format for modern outdoor spaces and pathways.",
                    finishes: "Structured, Anti-Skid",
                    usage: "Terrace, Walkway"
                }
            ]
        },

        slab: {
            title: "Large Format Slab Sizes",
            description: "Statement-making dimensions for seamless and premium surfaces.",
            items: [
                {
                    size: "800 × 1600",
                    type: "Large Rectangle",
                    description: "A large-format slab for elegant and contemporary surface applications.",
                    finishes: "Polished, Matte",
                    usage: "Flooring, Feature Walls"
                },
                {
                    size: "1200 × 1200",
                    type: "Large Square",
                    description: "A generous square format that creates a balanced, premium finish.",
                    finishes: "Polished, Satin",
                    usage: "Luxury Interiors"
                },
                {
                    size: "1200 × 2400",
                    type: "Extra Large Slab",
                    description: "An expansive surface format for sophisticated architectural applications.",
                    finishes: "Matte, Polished",
                    usage: "Walls, Countertops"
                },
                {
                    size: "1600 × 3200",
                    type: "Extra Large Slab",
                    description: "An extra-large format for statement surfaces and selected design applications.",
                    finishes: "Polished, Matte",
                    usage: "Feature Surfaces"
                }
            ]
        }

    };


    let activeCategory = "floor";
    let activeSizeIndex = 0;


    function renderSizeOptions() {

        const data = sizeData[activeCategory];

        categoryTitle.textContent = data.title;
        categoryDescription.textContent = data.description;

        optionsContainer.innerHTML = "";

        data.items.forEach((item, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "tq-size-option";

            if (index === activeSizeIndex) {
                button.classList.add("active");
            }

            const isSquare = item.size.split(" × ")[0] ===
                item.size.split(" × ")[1];

            button.innerHTML = `
                <span class="tq-size-option-icon">
                    <i data-lucide="${isSquare ? "square" : "rectangle-horizontal"}"></i>
                </span>
                <strong>${item.size}</strong>
                <small>${item.type}</small>
            `;

            button.addEventListener("click", function () {

                activeSizeIndex = index;

                optionsContainer.querySelectorAll(".tq-size-option")
                    .forEach(option => option.classList.remove("active"));

                button.classList.add("active");

                updateSizeDetails();
            });

            optionsContainer.appendChild(button);

        });

        if (window.lucide) {
            lucide.createIcons();
        }

        updateSizeDetails();
    }


    function updateSizeDetails() {

        const item = sizeData[activeCategory].items[activeSizeIndex];

        const dimensions = item.size.split(" × ");
        const width = Number(dimensions[0]);
        const height = Number(dimensions[1]);

        selectedSize.textContent = item.size + " mm";
        selectedDescription.textContent = item.description;

        selectedCategory.textContent = sizeData[activeCategory].title
            .replace(" Sizes", "");

        selectedFinishes.textContent = item.finishes;
        selectedUsage.textContent = item.usage;

        shapeLabel.textContent = item.size;

        widthLabel.textContent = width + " mm";
        heightLabel.textContent = height + " mm";

        /*
          Keep the visual diagram within a fixed area.
          This is illustrative and not a physical scale drawing.
        */

        const maxDimension = Math.max(width, height);
        const visualWidth = (width / maxDimension) * 155;
        const visualHeight = (height / maxDimension) * 155;

        shape.style.width = visualWidth + "px";
        shape.style.height = visualHeight + "px";

        enquiryLink.href =
            "contact.html?category=" +
            encodeURIComponent(activeCategory) +
            "&size=" +
            encodeURIComponent(item.size);

    }


    /* CATEGORY SWITCHING */

    categoryButtons.forEach(button => {

        button.addEventListener("click", function () {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            activeCategory = this.dataset.category;
            activeSizeIndex = 0;

            renderSizeOptions();

        });

    });


    /* INITIALISE */

    renderSizeOptions();

    if (window.lucide) {
        lucide.createIcons();
    }

});


/* =========================================
   TERRAQUO - PRODUCT COMPARISON
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".tq-compare-section");

    if (!section) return;

    const selectors = [
        section.querySelector("#tqCompareProduct1"),
        section.querySelector("#tqCompareProduct2"),
        section.querySelector("#tqCompareProduct3")
    ];

    const countLabel = section.querySelector("#tqCompareCount");
    const resetButton = section.querySelector("#tqCompareReset");

    const defaultValues = ["calacatta", "grey-concrete", ""];

    const products = {

        "calacatta": {
            name: "Calacatta Marble Tile",
            category: "Floor Tiles",
            size: "600 × 1200 mm",
            finish: "Polished",
            material: "Porcelain",
            usage: "Living Room, Bedroom",
            appearance: "Natural Marble Look",
            feature: "Elegant Veining",
            image: "images/product-calacatta-marble.jpg",
            alt: "Calacatta Marble Tile"
        },

        "grey-concrete": {
            name: "Grey Concrete Tile",
            category: "Floor Tiles",
            size: "800 × 800 mm",
            finish: "Matte",
            material: "Porcelain",
            usage: "Living Room, Commercial",
            appearance: "Concrete Look",
            feature: "Modern Minimal Look",
            image: "images/product-grey-concrete.jpg",
            alt: "Grey Concrete Tile"
        },

        "terrazzo": {
            name: "Terrazzo Floor Tile",
            category: "Floor Tiles",
            size: "600 × 600 mm",
            finish: "Matte",
            material: "Porcelain",
            usage: "Living Room, Kitchen",
            appearance: "Terrazzo Pattern",
            feature: "Decorative Stone Chips",
            image: "images/product-terrazzo-floor.jpg",
            alt: "Terrazzo Floor Tile"
        },

        "beige-texture": {
            name: "Beige Texture Wall Tile",
            category: "Wall Tiles",
            size: "300 × 600 mm",
            finish: "Textured",
            material: "Ceramic",
            usage: "Bathroom, Feature Wall",
            appearance: "Natural Textured Look",
            feature: "Subtle Surface Texture",
            image: "images/product-beige-texture.jpg",
            alt: "Beige Texture Wall Tile"
        },

        "leaf-texture": {
            name: "Leaf Texture Wall Tile",
            category: "Wall Tiles",
            size: "300 × 600 mm",
            finish: "Matt, Textured",
            material: "Ceramic",
            usage: "Bathroom, Kitchen",
            appearance: "Botanical Pattern",
            feature: "Decorative Leaf Design",
            image: "images/product-leaf-texture.jpg",
            alt: "Leaf Texture Wall Tile"
        },

        "outdoor-stone": {
            name: "Outdoor Stone Tile",
            category: "Outdoor Tiles",
            size: "600 × 600 mm",
            finish: "Anti-Skid Matte",
            material: "Porcelain",
            usage: "Patio, Balcony, Terrace",
            appearance: "Natural Stone Look",
            feature: "Textured Outdoor Surface",
            image: "images/product-outdoor-stone.jpg",
            alt: "Outdoor Stone Tile"
        },

        "counter-basin": {
            name: "Countertop Basin",
            category: "Sanitaryware",
            size: "Oval Design",
            finish: "Glossy",
            material: "Ceramic",
            usage: "Bathroom Vanity",
            appearance: "Contemporary Design",
            feature: "Elegant Countertop Style",
            image: "images/product-counter-basin.jpg",
            alt: "Countertop Basin"
        },

        "wall-wc": {
            name: "Smart Wall Hung WC",
            category: "Sanitaryware",
            size: "Dual Flush",
            finish: "Glossy",
            material: "Vitreous China",
            usage: "Modern Bathrooms",
            appearance: "Minimal Contemporary",
            feature: "Wall Hung Design",
            image: "images/product-smart-wall-wc.jpg",
            alt: "Smart Wall Hung WC"
        }

    };


    const fields = [
        "Category",
        "Size",
        "Finish",
        "Material",
        "Usage",
        "Appearance",
        "Feature"
    ];

    const productProperties = [
        "category",
        "size",
        "finish",
        "material",
        "usage",
        "appearance",
        "feature"
    ];


    function getSelectedProducts() {
        return selectors.map(select => select.value);
    }


    function updateProductHeader(index, product) {

        const header = section.querySelector(
            "#tqCompareHead" + (index + 1)
        );

        header.innerHTML = "";

        if (!product) {

            header.classList.add("tq-compare-empty");

            const iconBox = document.createElement("div");
            iconBox.className = "tq-compare-empty-icon";

            const icon = document.createElement("i");
            icon.setAttribute("data-lucide", "plus");

            iconBox.appendChild(icon);

            const title = document.createElement("h4");
            title.textContent = "Add Product";

            const label = document.createElement("span");
            label.textContent = "Optional";

            header.append(iconBox, title, label);

            return;
        }

        header.classList.remove("tq-compare-empty");

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.alt;

        const title = document.createElement("h4");
        title.textContent = product.name;

        const category = document.createElement("span");
        category.textContent = product.category;

        header.append(image, title, category);
    }


    function updateComparison() {

        const selectedValues = getSelectedProducts();

        const selectedCount = selectedValues.filter(Boolean).length;

        countLabel.textContent =
            selectedCount + (selectedCount === 1
                ? " Product Selected"
                : " Products Selected");


        selectors.forEach((select, index) => {

            const product = products[select.value] || null;

            updateProductHeader(index, product);

            productProperties.forEach((property, rowIndex) => {

                const cell = section.querySelector(
                    "#tqCompare" + fields[rowIndex] + (index + 1)
                );

                if (cell) {
                    cell.textContent = product ? product[property] : "—";
                }

            });

        });

        if (window.lucide) {
            lucide.createIcons();
        }

    }


    /* PRODUCT SELECTION */

    selectors.forEach((select, index) => {

        let previousValue = select.value;

        select.addEventListener("change", function () {

            const newValue = this.value;

            const isDuplicate = newValue &&
                selectors.some((otherSelect, otherIndex) => {
                    return otherIndex !== index &&
                        otherSelect.value === newValue;
                });

            if (isDuplicate) {

                alert("This product is already selected. Please choose a different product.");

                this.value = previousValue;
                return;
            }

            previousValue = newValue;

            updateComparison();

        });

    });


    /* RESET */

    resetButton.addEventListener("click", function () {

        selectors.forEach((select, index) => {
            select.value = defaultValues[index];
        });

        selectors.forEach((select, index) => {
            select.dispatchEvent(new Event("change"));
        });

        updateComparison();

    });


    /* INITIALISE */

    updateComparison();

});


/* =========================================
   TERRAQUO - EXPLORE BY SPACE JS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const roomData = {

        bathroom: {
            name: "Bathroom",
            count: "36 Designs",
            images: [
                "images/space-bathroom-1.jpg",
                "images/space-bathroom-2.jpg",
                "images/space-bathroom-3.jpg"
            ],
            alt: "Bathroom tile inspiration"
        },

        kitchen: {
            name: "Kitchen",
            count: "28 Designs",
            images: [
                "images/space-kitchen-1.jpg",
                "images/space-kitchen-2.jpg",
                "images/space-kitchen-3.jpg"
            ],
            alt: "Kitchen tile inspiration"
        },

        living: {
            name: "Living Room",
            count: "42 Designs",
            images: [
                "images/space-living-1.jpg",
                "images/space-living-2.jpg",
                "images/space-living-3.jpg"
            ],
            alt: "Living room tile inspiration"
        },

        bedroom: {
            name: "Bedroom",
            count: "24 Designs",
            images: [
                "images/space-bedroom-1.jpg",
                "images/space-bedroom-2.jpg",
                "images/space-bedroom-3.jpg"
            ],
            alt: "Bedroom tile inspiration"
        },

        outdoor: {
            name: "Outdoor",
            count: "18 Designs",
            images: [
                "images/space-outdoor-1.jpg",
                "images/space-outdoor-2.jpg",
                "images/space-outdoor-3.jpg"
            ],
            alt: "Outdoor tile inspiration"
        }

    };

    const roomButtons = document.querySelectorAll(".tq-room-option");
    const mainImage = document.getElementById("tqSpaceMainImage");
    const roomLabel = document.getElementById("tqSpaceRoomLabel");
    const designNumber = document.getElementById("tqSpaceDesignNumber");
    const thumbnailsContainer = document.querySelector(".tq-space-thumbnails");
    const pagination = document.getElementById("tqSpacePagination");
    const prevButton = document.getElementById("tqSpacePrev");
    const nextButton = document.getElementById("tqSpaceNext");
    const thumbNext = document.getElementById("tqThumbNext");
    const visualizerLink = document.querySelector(".tq-try-visualizer");

    let currentRoom = "bathroom";
    let currentIndex = 0;

    if (!mainImage || !thumbnailsContainer) return;


    /* UPDATE MAIN IMAGE */

    function updateImage(index) {

        const room = roomData[currentRoom];

        currentIndex = (index + room.images.length) % room.images.length;

        mainImage.classList.add("is-changing");

        const newImage = new Image();

        newImage.onload = function () {

            mainImage.src = room.images[currentIndex];
            mainImage.alt = room.alt;

            mainImage.classList.remove("is-changing");

        };

        newImage.onerror = function () {

            mainImage.src = room.images[currentIndex];
            mainImage.classList.remove("is-changing");

        };

        newImage.src = room.images[currentIndex];

        updateThumbnails();
        updatePagination();

        if (visualizerLink) {
            visualizerLink.href = "#";
        }
    }


    /* UPDATE THUMBNAILS */

    function updateThumbnails() {

        const room = roomData[currentRoom];

        const oldThumbs = thumbnailsContainer.querySelectorAll(".tq-space-thumb");

        oldThumbs.forEach(function (thumb) {
            thumb.remove();
        });

        const scrollButton = document.getElementById("tqThumbNext");

        room.images.forEach(function (image, index) {

            const button = document.createElement("button");

            button.className = "tq-space-thumb" +
                (index === currentIndex ? " active" : "");

            button.type = "button";
            button.setAttribute("aria-label", "View design " + (index + 1));
            button.setAttribute("aria-pressed", index === currentIndex ? "true" : "false");

            button.innerHTML = `
                <img src="${image}" alt="${room.alt} ${index + 1}">
                <span class="tq-thumb-check">
                    <i data-lucide="check"></i>
                </span>
            `;

            button.addEventListener("click", function () {
                updateImage(index);
            });

            thumbnailsContainer.insertBefore(button, scrollButton);

        });

        if (window.lucide) {
            lucide.createIcons();
        }
    }


    /* UPDATE PAGINATION */

    function updatePagination() {

        const room = roomData[currentRoom];

        pagination.innerHTML = "";

        room.images.forEach(function (image, index) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "tq-space-dot" +
                (index === currentIndex ? " active" : "");

            dot.setAttribute("aria-label", "Go to design " + (index + 1));

            dot.addEventListener("click", function () {
                updateImage(index);
            });

            pagination.appendChild(dot);

        });
    }


    /* CHANGE ROOM */

    function changeRoom(roomKey) {

        if (!roomData[roomKey]) return;

        currentRoom = roomKey;
        currentIndex = 0;

        roomButtons.forEach(function (button) {

            const isActive = button.dataset.room === roomKey;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");

        });

        roomLabel.textContent = roomData[roomKey].name;
        designNumber.textContent = roomData[roomKey].count;

        updateImage(0);
    }


    /* ROOM BUTTON EVENTS */

    roomButtons.forEach(function (button) {

        button.addEventListener("click", function () {
            changeRoom(button.dataset.room);
        });

    });


    /* PREVIOUS / NEXT */

    prevButton.addEventListener("click", function () {
        updateImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        updateImage(currentIndex + 1);
    });


    /* THUMBNAIL NEXT */

    thumbNext.addEventListener("click", function () {
        updateImage(currentIndex + 1);
    });


    /* INITIALIZE */

    changeRoom("bathroom");

    if (window.lucide) {
        lucide.createIcons();
    }

});


/* =========================================
   TERRAQUO - INTERACTIVE VISUALIZER JS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const tiles = {
        "marble-white": {
            name: "White Calacatta Marble",
            image: "images/tile-marble-white.jpg",
            category: "Marble"
        },
        "stone-grey": {
            name: "Grey Natural Stone",
            image: "images/tile-stone-grey.jpg",
            category: "Stone"
        },
        "beige-marble": {
            name: "Beige Marble",
            image: "images/tile-beige-marble.jpg",
            category: "Marble"
        },
        "dark-marble": {
            name: "Dark Marble",
            image: "images/tile-dark-marble.jpg",
            category: "Marble"
        },
        "wood-tile": {
            name: "Natural Wood Finish",
            image: "images/tile-wood-finish.jpg",
            category: "Wood"
        },
        "terrazzo": {
            name: "Modern Terrazzo",
            image: "images/tile-terrazzo.jpg",
            category: "Pattern"
        }
    };

    const rooms = {
        living: {
            name: "Living Room",
            image: "images/visualizer-living-room.jpg"
        },
        bathroom: {
            name: "Bathroom",
            image: "images/visualizer-bathroom.jpg"
        },
        kitchen: {
            name: "Kitchen",
            image: "images/visualizer-kitchen.jpg"
        },
        bedroom: {
            name: "Bedroom",
            image: "images/visualizer-bedroom.jpg"
        }
    };

    const scene = document.getElementById("tqVisualizerScene");
    const mainImage = scene?.querySelector(".tq-visualizer-room-image");
    const floorOverlay = document.getElementById("tqFloorOverlay");
    const wallOverlay = document.getElementById("tqWallOverlay");

    const floorHotspot = document.querySelector(".tq-floor-hotspot");
    const wallHotspot = document.querySelector(".tq-wall-hotspot");

    const toolButtons = document.querySelectorAll(".tq-tool-btn");
    const toolPanel = document.getElementById("tqToolPanel");
    const toolPanelTitle = document.getElementById("tqToolPanelTitle");
    const toolPanelContent = document.getElementById("tqToolPanelContent");
    const closeToolPanel = document.getElementById("tqCloseToolPanel");

    const swatchList = document.getElementById("tqSwatchList");
    const swatchPrev = document.getElementById("tqSwatchPrev");
    const swatchNext = document.getElementById("tqSwatchNext");

    const selectedTileName = document.getElementById("tqSelectedTileName");
    const selectedSurface = document.getElementById("tqSelectedSurface");
    const resetButton = document.getElementById("tqVisualizerReset");

    if (!scene || !mainImage || !floorOverlay || !wallOverlay) return;

    let activeSurface = "floor";
    let selectedFloor = "marble-white";
    let selectedWall = "marble-white";
    let currentRoom = "living";
    let activeTool = "tiles";

    const originalFloor = selectedFloor;
    const originalWall = selectedWall;


    /* APPLY TILE TEXTURE */

    function applyTexture(surface, tileKey) {

        const tile = tiles[tileKey];

        if (!tile) return;

        const overlay = surface === "floor"
            ? floorOverlay
            : wallOverlay;

        overlay.style.backgroundImage = `url("${tile.image}")`;
        overlay.style.opacity = "0.88";

        if (surface === "floor") {
            selectedFloor = tileKey;
        } else {
            selectedWall = tileKey;
        }

        updateSelectedInfo();
        updateSwatchSelection();
    }


    /* SELECTED TILE INFORMATION */

    function updateSelectedInfo() {

        const tileKey = activeSurface === "floor"
            ? selectedFloor
            : selectedWall;

        selectedTileName.textContent = tiles[tileKey].name;

        selectedSurface.textContent =
            "Applied to " +
            (activeSurface === "floor" ? "Floor" : "Wall");
    }


    /* SURFACE SELECTION */

    function selectSurface(surface) {

        activeSurface = surface;

        floorHotspot.classList.toggle(
            "active", surface === "floor"
        );

        wallHotspot.classList.toggle(
            "active", surface === "wall"
        );

        updateSelectedInfo();
        updateSwatchSelection();
    }

    floorHotspot.addEventListener("click", function () {
        selectSurface("floor");
    });

    wallHotspot.addEventListener("click", function () {
        selectSurface("wall");
    });


    /* SWATCH SELECTION */

    function updateSwatchSelection() {

        const selectedKey = activeSurface === "floor"
            ? selectedFloor
            : selectedWall;

        document.querySelectorAll(".tq-swatch").forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.tile === selectedKey
            );

        });
    }

    function selectTile(tileKey) {

        if (!tiles[tileKey]) return;

        applyTexture(activeSurface, tileKey);
    }

    document.querySelectorAll(".tq-swatch").forEach(function (button) {

        button.addEventListener("click", function () {
            selectTile(button.dataset.tile);
        });

    });


    /* TILE CATEGORY DATA */

    const toolOptions = {

        tiles: {
            title: "Choose Your Tile",
            items: [
                ["marble-white", "White Marble"],
                ["stone-grey", "Grey Stone"],
                ["beige-marble", "Beige Marble"],
                ["dark-marble", "Dark Marble"],
                ["wood-tile", "Wood Finish"],
                ["terrazzo", "Terrazzo"]
            ]
        },

        colors: {
            title: "Explore Colors",
            items: [
                ["beige-marble", "Warm Beige"],
                ["marble-white", "Pure White"],
                ["stone-grey", "Natural Grey"],
                ["dark-marble", "Charcoal"]
            ]
        },

        patterns: {
            title: "Explore Patterns",
            items: [
                ["terrazzo", "Terrazzo"],
                ["wood-tile", "Wood Grain"],
                ["marble-white", "Marble Veins"],
                ["stone-grey", "Stone Texture"]
            ]
        },

        spaces: {
            title: "Choose Your Space",
            items: [
                ["living", "Living Room"],
                ["bathroom", "Bathroom"],
                ["kitchen", "Kitchen"],
                ["bedroom", "Bedroom"]
            ]
        }

    };


    /* TOOL PANEL */

    function openTool(tool) {

        activeTool = tool;

        toolButtons.forEach(function (button) {
            button.classList.toggle(
                "active",
                button.dataset.tool === tool
            );
        });

        const config = toolOptions[tool];

        toolPanelTitle.textContent = config.title;
        toolPanelContent.innerHTML = "";

        config.items.forEach(function (item) {

            const [key, label] = item;
            const button = document.createElement("button");

            button.type = "button";
            button.className = "tq-panel-option";

            if (tool === "spaces") {

                button.innerHTML = `
                    <img src="${rooms[key].image}" alt="${label}">
                    <span>${label}</span>
                `;

                button.addEventListener("click", function () {
                    changeRoom(key);
                });

            } else {

                button.innerHTML = `
                    <img src="${tiles[key].image}" alt="${label}">
                    <span>${label}</span>
                `;

                button.addEventListener("click", function () {
                    selectTile(key);
                    updatePanelActive(key);
                });

            }

            toolPanelContent.appendChild(button);

        });

        toolPanel.classList.add("open");
        updatePanelActive();

    }


    /* PANEL ACTIVE ITEM */

    function updatePanelActive(selectedKey) {

        toolPanelContent.querySelectorAll(".tq-panel-option")
            .forEach(function (button, index) {

                const key = toolOptions[activeTool].items[index][0];

                const activeKey = activeTool === "spaces"
                    ? currentRoom
                    : (activeSurface === "floor" ? selectedFloor : selectedWall);

                button.classList.toggle(
                    "active",
                    key === (selectedKey || activeKey)
                );

            });
    }


    toolButtons.forEach(function (button) {

        button.addEventListener("click", function () {
            openTool(button.dataset.tool);
        });

    });

    closeToolPanel.addEventListener("click", function () {
        toolPanel.classList.remove("open");
    });


    /* CHANGE ROOM */

    function changeRoom(roomKey) {

        if (!rooms[roomKey]) return;

        currentRoom = roomKey;

        mainImage.src = rooms[roomKey].image;
        mainImage.alt = rooms[roomKey].name + " tile visualization";

        updatePanelActive();
    }


    /* SWATCH SCROLL */

    swatchPrev.addEventListener("click", function () {

        swatchList.scrollBy({
            left: -130,
            behavior: "smooth"
        });

    });

    swatchNext.addEventListener("click", function () {

        swatchList.scrollBy({
            left: 130,
            behavior: "smooth"
        });

    });


    /* RESET VISUALIZER */

    resetButton.addEventListener("click", function () {

        currentRoom = "living";
        activeSurface = "floor";

        mainImage.src = rooms.living.image;

        selectedFloor = originalFloor;
        selectedWall = originalWall;

        applyTexture("floor", originalFloor);
        applyTexture("wall", originalWall);

        selectSurface("floor");

        updateSwatchSelection();
        updatePanelActive();

        toolPanel.classList.remove("open");

    });


    /* INITIALIZE */

    applyTexture("floor", selectedFloor);
    applyTexture("wall", selectedWall);
    selectSurface("floor");

    if (window.lucide) {
        lucide.createIcons();
    }

});


