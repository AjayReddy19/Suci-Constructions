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

// ================= CONTACT FORM (MAILTO) =================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const project = document.getElementById("project").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("New Consultation Request");

    const body = encodeURIComponent(
`Name: ${name}

Email: ${email}

Project Type: ${project}

Project Details:
${message}`
    );

    window.location.href =
        `mailto:suciconstructions@gmail.com?subject=${subject}&body=${body}`;

});