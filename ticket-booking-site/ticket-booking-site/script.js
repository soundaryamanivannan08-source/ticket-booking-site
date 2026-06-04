document.addEventListener("DOMContentLoaded", () => {

    // =========================================================================
    // 1. PRELOADER
    // =========================================================================
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hidden");
        }, 800);
    });
    // Fallback: hide preloader after 3s max
    setTimeout(() => preloader.classList.add("hidden"), 3000);


    // =========================================================================
    // 2. CUSTOM CURSOR
    // =========================================================================
    const cursorDot = document.getElementById("cursorDot");
    const cursorOutline = document.getElementById("cursorOutline");
    let cursorX = 0, cursorY = 0;
    let outlineX = 0, outlineY = 0;

    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
            cursorDot.style.left = cursorX - 4 + "px";
            cursorDot.style.top = cursorY - 4 + "px";
        });

        function animateCursor() {
            outlineX += (cursorX - outlineX) * 0.15;
            outlineY += (cursorY - outlineY) * 0.15;
            cursorOutline.style.left = outlineX + "px";
            cursorOutline.style.top = outlineY + "px";
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect on interactive elements
        const hoverTargets = document.querySelectorAll("a, button, .btn, .event-card, .venue-card, .tab-btn, input");
        hoverTargets.forEach(el => {
            el.addEventListener("mouseenter", () => cursorOutline.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => cursorOutline.classList.remove("cursor-hover"));
        });
    } else {
        // Hide custom cursor on touch devices
        if (cursorDot) cursorDot.style.display = "none";
        if (cursorOutline) cursorOutline.style.display = "none";
    }


    // =========================================================================
    // 3. MOBILE MENU
    // =========================================================================
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("navMenu");

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            const icon = mobileMenuBtn.querySelector("i");
            if (navMenu.classList.contains("active")) {
                icon.classList.replace("fa-bars", "fa-xmark");
            } else {
                icon.classList.replace("fa-xmark", "fa-bars");
            }
        });

        // Close menu on link click
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                mobileMenuBtn.querySelector("i").className = "fa-solid fa-bars";
            });
        });
    }


    // =========================================================================
    // 4. HEADER SCROLL EFFECT
    // =========================================================================
    const header = document.getElementById("mainHeader");
    const backToTopBtn = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        // Header shadow on scroll
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 50);
        }
        // Back to top button visibility
        if (backToTopBtn) {
            backToTopBtn.classList.toggle("visible", window.scrollY > 600);
        }
    });

    // Back to top click
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    // =========================================================================
    // 5. SCROLL-TO-REVEAL ANIMATIONS (Custom AOS Engine)
    // =========================================================================
    const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the CSS custom property delay or default to 0
                const delay = getComputedStyle(entry.target).getPropertyValue('--delay');
                const delayMs = delay ? parseFloat(delay) * 1000 : 0;

                setTimeout(() => {
                    entry.target.classList.add("reveal-active");
                }, delayMs);

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // =========================================================================
    // 6. IMAGE CLIP-PATH REVEAL
    // =========================================================================
    const imgRevealElements = document.querySelectorAll(".img-reveal");

    const imgRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("revealed");
                }, 200);
                imgRevealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px"
    });

    imgRevealElements.forEach(el => imgRevealObserver.observe(el));


    // =========================================================================
    // 7. ANIMATED COUNTER
    // =========================================================================
    const counters = document.querySelectorAll(".counter");
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute("data-target"));
                    const duration = 2000;
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Easing: ease-out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(eased * target);

                        counter.textContent = current.toLocaleString();

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target.toLocaleString();
                        }
                    }
                    requestAnimationFrame(updateCounter);
                });
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector(".stats-section");
    if (statsSection) counterObserver.observe(statsSection);


    // =========================================================================
    // 8. ACTIVE NAV LINK TRACKING
    // =========================================================================
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: "-80px 0px -50% 0px"
    });

    sections.forEach(section => navObserver.observe(section));


    // =========================================================================
    // 9. FILTER TABS INTERACTION & ACTUAL FILTERING
    // =========================================================================
    const tabBtns = document.querySelectorAll(".tab-btn");
    const eventCardsContainer = document.querySelectorAll(".events-grid .event-card");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active state
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Filter logic
            const category = btn.textContent.trim().toLowerCase();
            
            eventCardsContainer.forEach(card => {
                const badge = card.querySelector(".card-badge");
                const cardCategory = badge ? badge.textContent.trim().toLowerCase() : "";
                
                if (category === "all" || cardCategory === category) {
                    card.style.display = "block";
                    // Brief entrance animation
                    card.style.opacity = "0";
                    card.style.transform = "translateY(20px)";
                    setTimeout(() => {
                        card.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    card.style.display = "none";
                }
            });
        });
    });


    // =========================================================================
    // 10. PARALLAX EFFECT ON HERO SHAPES
    // =========================================================================
    if (window.matchMedia("(pointer: fine)").matches) {
        const shapes = document.querySelectorAll(".shape");
        document.addEventListener("mousemove", (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            shapes.forEach((shape, i) => {
                const speed = (i + 1) * 12;
                shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }


    // =========================================================================
    // 11. TILT EFFECT ON EVENT CARDS (Desktop only)
    // =========================================================================
    if (window.matchMedia("(pointer: fine)").matches) {
        const eventCards = document.querySelectorAll(".event-card");
        eventCards.forEach(card => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / centerY * -4;
                const rotateY = (x - centerX) / centerX * 4;
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }


    // =========================================================================
    // 12. SMOOTH SCROLL FOR ANCHOR LINKS
    // =========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                const headerOffset = 90;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // =========================================================================
    // 13. SEARCH FORM FUNCTIONALITY
    // =========================================================================
    const searchForm = document.querySelector(".search-form");
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputs = searchForm.querySelectorAll("input");
            const searchTerm = inputs[0].value;
            const locationTerm = inputs[1].value;
            
            if (!searchTerm && !locationTerm) {
                alert("Please enter a search term or location.");
                return;
            }
            
            // Redirect to 404 to demonstrate error page
            window.location.href = "404.html";
        });
    }

    // =========================================================================
    // 14. BOOK TICKETS & QUICK VIEW BUTTONS
    // =========================================================================
    const bookBtns = document.querySelectorAll(".btn-card-action, .exp-footer .btn-primary");
    bookBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const card = e.target.closest(".event-card, .experience-card");
            const title = card ? card.querySelector("h3").textContent : "Tickets";
            
            // Redirect to 404 page
            window.location.href = "404.html";
        });
    });

    const quickViewBtns = document.querySelectorAll(".btn-quick-view");
    quickViewBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "404.html";
        });
    });

    // =========================================================================
    // 15. NEWSLETTER SUBSCRIPTION
    // =========================================================================
    const newsletterForm = document.querySelector(".newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input[type='email']");
            if (emailInput.value) {
                alert(`Success! You have subscribed with: ${emailInput.value}\nWe'll send you the latest updates and exclusive access.`);
                emailInput.value = "";
            }
        });
    }

    // =========================================================================
    // 16. SIGN IN BUTTON
    // =========================================================================
    const signInBtn = document.getElementById("signInBtn");
    if (signInBtn) {
        signInBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "404.html";
        });
    }

});