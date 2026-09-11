document.addEventListener("DOMContentLoaded", () => {

    // Page entrance animation
    document.body.style.opacity = "0";
    document.body.style.transform = "translateY(10px)";

    requestAnimationFrame(() => {
        document.body.style.transition =
            "opacity .6s ease, transform .6s ease";

        document.body.style.opacity = "1";
        document.body.style.transform = "translateY(0)";
    });


    // Smooth navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // Reveal animation
    const revealElements = document.querySelectorAll(
        ".service-card, .process-item, .intro-content, .section-header"
    );

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition =
            "opacity .7s ease, transform .7s ease";

        observer.observe(element);

    });

});