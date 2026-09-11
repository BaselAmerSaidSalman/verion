document.addEventListener("DOMContentLoaded", () => {

    const saveButton =
        document.getElementById("saveProfile");

    const logoutButton =
        document.getElementById("logout");


    saveButton.addEventListener("click", () => {

        const originalText = saveButton.innerText;

        saveButton.innerText = "SAVED ✓";

        setTimeout(() => {
            saveButton.innerText = originalText;
        }, 1800);

    });


    logoutButton.addEventListener("click", () => {

        window.location.href = "login.html";

    });

});