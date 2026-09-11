/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 700);

});


/* =========================
   MOBILE MENU
========================= */

const mobileMenuBtn =
    document.getElementById("mobileMenuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");

mobileMenuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("open");

});


/* Close mobile menu after clicking */

document
    .querySelectorAll(".mobile-menu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("open");

        });

    });


/* =========================
   CURSOR GLOW
========================= */

const cursorGlow =
    document.getElementById("cursorGlow");

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left =
        event.clientX + "px";

    cursorGlow.style.top =
        event.clientY + "px";

});


/* =========================
   COUNTERS
========================= */

const counters =
    document.querySelectorAll("[data-count]");

let countersStarted = false;

function startCounters() {

    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(counter => {

        const target =
            Number(counter.dataset.count);

        let current = 0;

        const duration = 1400;

        const increment =
            target / (duration / 20);

        const interval =
            setInterval(() => {

                current += increment;

                if (current >= target) {

                    counter.textContent =
                        target + "+";

                    clearInterval(interval);

                } else {

                    counter.textContent =
                        Math.floor(current);

                }

            }, 20);

    });

}


/* =========================
   INTERSECTION OBSERVER
========================= */

const statsSection =
    document.querySelector(".stats-section");

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startCounters();

                }

            });

        },
        {
            threshold: 0.4
        }
    );

observer.observe(statsSection);


/* =========================
   DISCUSSION FILTER
========================= */

const filterButtons =
    document.querySelectorAll(".filter");

const discussionCards =
    document.querySelectorAll(".discussion-card");

const noResults =
    document.getElementById("noResults");

const searchInput =
    document.getElementById("searchInput");

let currentFilter = "all";


function filterDiscussions() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();

    let visibleCount = 0;

    discussionCards.forEach(card => {

        const category =
            card.dataset.category;

        const title =
            card.dataset.title.toLowerCase();

        const categoryMatch =
            currentFilter === "all" ||
            category === currentFilter;

        const searchMatch =
            title.includes(searchTerm);

        if (categoryMatch && searchMatch) {

            card.style.display = "grid";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleCount === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}


/* Filter buttons */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        filterDiscussions();

    });

});


/* Search */

searchInput.addEventListener(
    "input",
    filterDiscussions
);


/* =========================
   DISCUSSION CARD CLICK
========================= */

discussionCards.forEach(card => {

    card.addEventListener("click", () => {

        const communityURL =
            "https://verion.discourse.group/invites/V6ahCJ7xHN";

        window.open(
            communityURL,
            "_blank"
        );

    });

});


/* =========================
   REVEAL ON SCROLL
========================= */

const revealElements =
    document.querySelectorAll(
        ".intro, .discussions, .categories, .expert-section, .final-cta"
    );

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});