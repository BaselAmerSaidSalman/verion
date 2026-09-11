document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    if (menuBtn && sidebar) {

        menuBtn.addEventListener("click", () => {

            sidebar.classList.toggle("open");

        });

    }


    /*
        Close mobile sidebar
        when clicking a navigation link
    */

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 900) {

                sidebar.classList.remove("open");

            }

        });

    });


    /*
        Course button interactions
    */

    document.querySelectorAll(".btn, .card-footer a").forEach(button => {

        button.addEventListener("click", () => {

            console.log("Opening course...");

        });

    });


    /*
        Animate progress bars
    */

    const progressBars = document.querySelectorAll(
        ".progress-bar span, .mini-progress span, .big-bar span"
    );


    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const width = entry.target.style.width;

                    entry.target.style.width = "0%";

                    setTimeout(() => {

                        entry.target.style.width = width;

                    }, 150);

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.5
        }

    );


    progressBars.forEach(bar => {

        observer.observe(bar);

    });


    /*
        Active navigation
    */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {

                item.classList.remove("active");

            });

            link.classList.add("active");

        });

    });


    /*
        Simple reveal animation
    */

    const sections = document.querySelectorAll(
        ".hero, .section, .progress-section"
    );


    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },

        {
            threshold: 0.08
        }

    );


    sections.forEach(section => {

        section.classList.add("reveal");

        revealObserver.observe(section);

    });

});