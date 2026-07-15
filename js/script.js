// Navbar color on scroll

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".custom-navbar");

    if (window.scrollY > 80) {

        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.08)";

        document.querySelectorAll(".nav-link").forEach(link => {

            link.style.color = "#222";

        });

    }

    else {

        navbar.style.background = "transparent";
        navbar.style.boxShadow = "none";

        document.querySelectorAll(".nav-link").forEach(link => {

            link.style.color = "white";

        });

    }

});