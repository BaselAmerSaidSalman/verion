/* =========================================================
   VÉRION BRANDING GUIDE
   JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const mobileMenu = document.getElementById("mobileMenu");

const navLinks = document.querySelector(".nav-links");


if (mobileMenu && navLinks) {

    mobileMenu.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });


    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   DOWNLOAD
========================================================= */

const downloadButton =
    document.getElementById("downloadButton");

const downloadStatus =
    document.getElementById("downloadStatus");


if (downloadButton) {

    downloadButton.addEventListener("click", () => {

        if (downloadStatus) {

            downloadStatus.textContent =
                "Preparing your Branding Guide...";

        }


        setTimeout(() => {

            if (downloadStatus) {

                downloadStatus.textContent =
                    "Your download should begin automatically.";

            }

        }, 1800);

    });

}


/* =========================================================
   MODULE HOVER EFFECT
========================================================= */

const modules =
    document.querySelectorAll(".module");


modules.forEach(module => {

    module.addEventListener("mouseenter", () => {

        module.style.transition = "0.4s ease";

    });

});


/* =========================================================
   SMOOTH INTERNAL LINKS
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }


        const target =
            document.querySelector(targetId);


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


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (!navbar) {
        return;
    }


    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(5,5,5,0.94)";

    } else {

        navbar.style.background =
            "rgba(5,5,5,0.78)";

    }

});


/* =========================================================
   DOWNLOAD FALLBACK
========================================================= */

if (downloadButton) {

    downloadButton.addEventListener("click", function(event) {

        const pdfPath =
            this.getAttribute("href");


        if (!pdfPath) {
            return;
        }


        console.log(
            "VÉRION Branding Guide:",
            pdfPath
        );

    });

}


/* =========================================================
   PAGE READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("page-loaded");

});