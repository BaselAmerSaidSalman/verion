/* =========================================================
   VÉRION — PREMIUM LUXURY MOTION SYSTEM
   Editorial / Luxury / Smooth / Minimal
   + SUPABASE FOUNDING OFFER COUNTER
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const body = document.body;

    const header =
        document.querySelector(".site-header");

    const toggle =
        document.querySelector(".nav-toggle");

    const nav =
        document.querySelector(".nav-links");

    const loader =
        document.querySelector(".verion-loader");


    /* =====================================================
       SUPABASE
    ===================================================== */

    /*
       IMPORTANT:
       This code expects the Supabase client to already
       exist as a global variable called "supabase".

       Example:

       const supabase = window.supabase.createClient(
           "YOUR_SUPABASE_URL",
           "YOUR_SUPABASE_ANON_KEY"
       );

       Do NOT create another client here if you already
       have one in your HTML / another JS file.
    */


    /* =====================================================
       LOADER
    ===================================================== */

    if (loader) {

        window.addEventListener("load", () => {

            setTimeout(() => {

                loader.classList.add("hide");

                body.classList.add("page-loaded");

            }, 1700);

        });

    } else {

        body.classList.add("page-loaded");

    }


    /* =====================================================
       HEADER SCROLL
    ===================================================== */

    const updateHeader = () => {

        if (!header) return;

        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 40
        );

    };

    updateHeader();

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const closeMenu = () => {

        body.classList.remove("menu-open");

        if (nav) {

            nav.classList.remove("active");

        }

        if (toggle) {

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

            toggle.setAttribute(
                "aria-label",
                "Open menu"
            );

        }

    };


    if (toggle && nav) {

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );


        toggle.addEventListener(
            "click",
            () => {

                const isOpen =
                    body.classList.toggle(
                        "menu-open"
                    );

                nav.classList.toggle(
                    "active",
                    isOpen
                );

                toggle.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                toggle.setAttribute(
                    "aria-label",
                    isOpen
                        ? "Close menu"
                        : "Open menu"
                );

            }
        );


        nav.querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    closeMenu
                );

            });

    }


    /* =====================================================
       ESCAPE MENU
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        }
    );


    /* =====================================================
       SMOOTH ANCHOR SCROLL
    ===================================================== */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const id =
                    link.getAttribute("href");

                if (
                    !id ||
                    id === "#"
                ) {

                    return;

                }

                const target =
                    document.querySelector(id);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


    /* =====================================================
       UNIVERSAL REVEAL SYSTEM
    ===================================================== */

    const revealElements =
        document.querySelectorAll(`
            .reveal,
            .branding-card,
            .brand-row,
            .pillar,
            .community-card,
            .offer-card,
            .offer-heading,
            .founding-card,
            .founding-badge,
            .founding-left,
            .founding-right,
            .build-item,
            .spots,
            .founding-button,
            .limited-note,
            .finale-inner
        `);


    /* =====================================================
       REVEAL OBSERVER
    ===================================================== */

    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) {

                        return;

                    }

                    entry.target.classList.add(
                        "is-visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.08,
                rootMargin:
                    "0px 0px -80px 0px"
            }
        );


    revealElements.forEach(
        element => {

            revealObserver.observe(element);

        }
    );


    /* =====================================================
       STAGGER ANIMATIONS
    ===================================================== */

    const staggerGroups = [

        ".branding-grid .branding-card",

        ".pillars-grid .pillar",

        ".brand-showcase .brand-row",

        ".build-list .build-item"

    ];


    staggerGroups.forEach(
        selector => {

            const elements =
                document.querySelectorAll(selector);

            elements.forEach(
                (element, index) => {

                    element.style.setProperty(
                        "--delay",
                        `${index * 120}ms`
                    );

                }
            );

        }
    );


    /* =====================================================
       HERO MOUSE PARALLAX
    ===================================================== */

    const hero =
        document.querySelector(".hero");

    const heroGlow =
        document.querySelector(".hero-glow");

    const heroGrid =
        document.querySelector(".hero-grid");


    const finePointer =
        window.matchMedia(
            "(pointer: fine)"
        ).matches;


    if (
        hero &&
        heroGlow &&
        heroGrid &&
        finePointer
    ) {

        hero.addEventListener(
            "mousemove",
            event => {

                const rect =
                    hero.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left)
                    / rect.width
                    - 0.5;

                const y =
                    (event.clientY - rect.top)
                    / rect.height
                    - 0.5;


                heroGlow.style.transform =
                    `translate3d(
                        ${x * 35}px,
                        ${y * 35}px,
                        0
                    )`;


                heroGrid.style.transform =
                    `translate3d(
                        ${x * 12}px,
                        ${y * 12}px,
                        0
                    )`;

            }
        );


        hero.addEventListener(
            "mouseleave",
            () => {

                heroGlow.style.transform =
                    "translate3d(0,0,0)";

                heroGrid.style.transform =
                    "translate3d(0,0,0)";

            }
        );

    }


    /* =====================================================
       SCROLL PARALLAX
    ===================================================== */

    const parallaxElements =
        document.querySelectorAll(
            ".hero-glow, .community-circle"
        );


    let ticking = false;


    const updateParallax = () => {

        if (ticking) return;

        ticking = true;


        requestAnimationFrame(() => {

            parallaxElements.forEach(
                element => {

                    if (
                        element.classList.contains(
                            "community-circle"
                        )
                    ) {

                        const rect =
                            element.getBoundingClientRect();

                        const offset =
                            (
                                window.innerHeight / 2
                            ) - rect.top;


                        element.style.transform =
                            `translateY(
                                ${offset * 0.035}px
                            )`;

                    }

                }
            );


            ticking = false;

        });

    };


    window.addEventListener(
        "scroll",
        updateParallax,
        { passive: true }
    );

    updateParallax();


    /* =====================================================
       GOLD TEXT SHIMMER
    ===================================================== */

    document
        .querySelectorAll(
            ".hero h1 em, " +
            ".section-head h2 span, " +
            ".big-statement h2 span, " +
            ".guide-header h2 span, " +
            ".finale h2 em"
        )
        .forEach(element => {

            element.classList.add(
                "gold-shimmer"
            );

        });


    /* =====================================================
       FOUNDING OFFER
       0 → 100 CONFIRMED FOUNDERS
    ===================================================== */

    const TOTAL_FOUNDERS = 100;


    /* =====================================================
       FOUNDING OFFER ELEMENTS
    ===================================================== */

    const spotsElement =
        document.getElementById(
            "spots-left"
        );


    const progressElement =
        document.getElementById(
            "founding-progress"
        );


    const foundingButton =
        document.querySelector(
            ".founding-button"
        );


    const limitedNote =
        document.querySelector(
            ".limited-note"
        );


    /* =====================================================
       CONFIRMED FOUNDERS
    ===================================================== */

    let confirmedFounders = 0;


    /* =====================================================
       UPDATE FOUNDING PROGRESS
    ===================================================== */

    const updateFoundingProgress = () => {

        if (!progressElement) return;


        /*
           Make sure the number is always
           between 0 and 100.
        */

        confirmedFounders =
            Math.max(
                0,
                Math.min(
                    confirmedFounders,
                    TOTAL_FOUNDERS
                )
            );


        /*
           Calculate progress percentage.
        */

        const percentage =
            (
                confirmedFounders /
                TOTAL_FOUNDERS
            ) * 100;


        /*
           Update number.
        */

        if (spotsElement) {

            spotsElement.textContent =
                confirmedFounders;

        }


        /*
           Update progress bar.
        */

        progressElement.style.width =
            `${percentage}%`;


        /* =================================================
           FOUNDING OFFER CLOSED
        ================================================= */

        if (
            confirmedFounders >=
            TOTAL_FOUNDERS
        ) {

            if (foundingButton) {

                foundingButton.textContent =
                    "FOUNDING OFFER CLOSED";


                foundingButton.removeAttribute(
                    "href"
                );


                foundingButton.classList.add(
                    "offer-closed"
                );


                foundingButton.setAttribute(
                    "aria-disabled",
                    "true"
                );

            }


            if (limitedNote) {

                limitedNote.textContent =
                    "100 founding spots have been claimed. The $200 offer has ended.";

            }

        }

    };


    /* =====================================================
       LOAD REAL FOUNDERS FROM SUPABASE
    ===================================================== */

    const loadFoundingProgress = async () => {

        try {

            /*
               Make sure Supabase exists.
            */

            if (
                typeof supabase ===
                "undefined"
            ) {

                console.error(
                    "SUPABASE ERROR: Supabase client is not defined."
                );

                return;

            }


            /*
               Call the PostgreSQL RPC function:

               get_confirmed_founders
            */

            const {
                data,
                error
            } = await supabase.rpc(
                "get_confirmed_founders"
            );


            /*
               Supabase returned an error.
            */

            if (error) {

                console.error(
                    "FOUNDING OFFER SUPABASE ERROR:",
                    error
                );

                return;

            }


            /*
               Convert returned value to number.
            */

            confirmedFounders =
                Number(data) || 0;


            /*
               Update UI.
            */

            updateFoundingProgress();


        } catch (error) {

            console.error(
                "FOUNDING OFFER ERROR:",
                error
            );

        }

    };


    /* =====================================================
       INITIALIZE FOUNDING OFFER
    ===================================================== */

    /*
       First show 0 immediately.
       Then replace it with the real Supabase number.
    */

    updateFoundingProgress();


    /*
       Load confirmed founders from database.
    */

    loadFoundingProgress();


    /* =====================================================
       AUTO REFRESH FOUNDING COUNTER
       Every 30 seconds
    ===================================================== */

    setInterval(
        loadFoundingProgress,
        30000
    );


    /* =====================================================
       FOUNDING CARD MOUSE LIGHT
    ===================================================== */

    const foundingCard =
        document.querySelector(
            ".founding-card"
        );


    if (
        foundingCard &&
        finePointer
    ) {

        foundingCard.addEventListener(
            "mousemove",
            event => {

                const rect =
                    foundingCard.getBoundingClientRect();


                const x =
                    (
                        event.clientX -
                        rect.left
                    )
                    / rect.width
                    * 100;


                const y =
                    (
                        event.clientY -
                        rect.top
                    )
                    / rect.height
                    * 100;


                foundingCard.style.setProperty(
                    "--mouse-x",
                    `${x}%`
                );


                foundingCard.style.setProperty(
                    "--mouse-y",
                    `${y}%`
                );

            }
        );


        foundingCard.addEventListener(
            "mouseleave",
            () => {

                foundingCard.style.setProperty(
                    "--mouse-x",
                    "50%"
                );


                foundingCard.style.setProperty(
                    "--mouse-y",
                    "50%"
                );

            }
        );

    }


    /* =====================================================
       BUTTON MAGNETIC EFFECT
    ===================================================== */

    const buttons =
        document.querySelectorAll(
            ".vx-btn, " +
            ".offer-button, " +
            ".founding-button"
        );


    if (finePointer) {

        buttons.forEach(button => {

            button.addEventListener(
                "mousemove",
                event => {

                    /*
                       Don't move closed buttons.
                    */

                    if (
                        button.classList.contains(
                            "offer-closed"
                        )
                    ) {

                        return;

                    }


                    const rect =
                        button.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;


                    const y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;


                    button.style.transform =
                        `translate(
                            ${x * 0.04}px,
                            ${y * 0.04 - 2}px
                        )`;

                }
            );


            button.addEventListener(
                "mouseleave",
                () => {

                    button.style.transform = "";

                }
            );

        });

    }


    /* =====================================================
       ACTIVE SECTION
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "main > section[id]"
        );


    const sectionObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "section-active"
                        );

                    }

                });

            },
            {
                threshold: 0.2
            }
        );


    sections.forEach(
        section => {

            sectionObserver.observe(section);

        }
    );


    /* =====================================================
       CURSOR-BASED CARD LIGHT
    ===================================================== */

    if (finePointer) {

        const cards =
            document.querySelectorAll(
                ".branding-card, .pillar"
            );


        cards.forEach(card => {

            card.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        (
                            event.clientX -
                            rect.left
                        )
                        / rect.width
                        * 100;


                    const y =
                        (
                            event.clientY -
                            rect.top
                        )
                        / rect.height
                        * 100;


                    card.style.setProperty(
                        "--mouse-x",
                        `${x}%`
                    );


                    card.style.setProperty(
                        "--mouse-y",
                        `${y}%`
                    );

                }
            );

        });

    }


    /* =====================================================
       REDUCED MOTION
    ===================================================== */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    if (
        reducedMotion.matches
    ) {

        document.documentElement.classList.add(
            "reduced-motion"
        );

    }


    reducedMotion.addEventListener?.(
        "change",
        event => {

            document.documentElement.classList.toggle(
                "reduced-motion",
                event.matches
            );

        }
    );


    /* =====================================================
       PAGE READY
    ===================================================== */

    requestAnimationFrame(() => {

        body.classList.add(
            "motion-ready"
        );

    });

});