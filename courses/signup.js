document.addEventListener("DOMContentLoaded", () => {

    const form =
        document.getElementById("signupForm");


    form.addEventListener("submit", (event) => {

        event.preventDefault();


        const name =
            document.getElementById("fullName").value;

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;
        }


        if (password.length < 6) {

            alert("Password must be at least 6 characters.");

            return;
        }


        /*
            TEMPORARY FRONTEND SIGNUP

            Lovable will replace this with
            Supabase Authentication + Database.
        */


        window.location.href = "index.html";

    });

});


document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");

  document.querySelectorAll("a").forEach(link => {
    if (link.hostname === window.location.hostname) {
      link.addEventListener("click", e => {
        const href = link.href;

        if (!href || href.includes("#")) return;

        e.preventDefault();
        document.body.classList.remove("page-loaded");
        document.body.classList.add("page-exit");

        setTimeout(() => {
          window.location.href = href;
        }, 350);
      });
    }
  });
});