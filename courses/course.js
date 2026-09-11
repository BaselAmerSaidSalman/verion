document.addEventListener("DOMContentLoaded", () => {

    const lessons = document.querySelectorAll(".lesson");

    lessons.forEach((lesson, index) => {

        lesson.addEventListener("click", () => {

            console.log(`Opening lesson ${index + 1}`);

        });

    });


    // Progress animation

    const progressFill = document.querySelector(".progress-fill");

    if (progressFill) {

        const finalWidth = progressFill.style.width;

        progressFill.style.width = "0%";

        setTimeout(() => {
            progressFill.style.width = finalWidth;
        }, 300);

    }

});