document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;


        if (!email || !password) {
            return;
        }


        /*
            TEMPORARY FRONTEND LOGIN

            Lovable will replace this with
            Supabase Authentication.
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