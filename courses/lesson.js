document.addEventListener("DOMContentLoaded", () => {

    const completeButton =
        document.getElementById("completeLesson");

    if (!completeButton) return;


    completeButton.addEventListener("click", () => {

        completeButton.innerHTML = "✓ COMPLETED";

        completeButton.classList.add("completed");

        completeButton.style.background = "transparent";
        completeButton.style.color = "#C6A15B";

    });

});