/* =========================================================
   VÉRION — PRIVACY POLICY
   JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("active");

    });


    /* Close menu after clicking a link */

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

        });

    });

}


/* =========================================================
   CURRENT YEAR
========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================================
   ACTIVE SIDEBAR LINK
========================================================= */

const sections = document.querySelectorAll(
    ".privacy-content section[id]"
);

const sidebarLinks = document.querySelectorAll(
    ".privacy-sidebar a"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                sidebarLinks.forEach(link => {

                    link.style.color = "";

                });

                const activeLink = document.querySelector(
                    `.privacy-sidebar a[href="#${entry.target.id}"]`
                );

                if (activeLink) {

                    activeLink.style.color = "#e3c77f";

                }

            }

        });

    },
    {
        rootMargin: "-20% 0px -70% 0px"
    }
);


sections.forEach(section => {

    observer.observe(section);

});


/* =========================================================
   SMOOTH SCROLL
========================================================= */

sidebarLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});