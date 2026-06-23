const toggleBtn = document.getElementById("themeToggle");

// Charger le thème sauvegardé
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️";
}

// Toggle
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    }
});
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const update = () => {
        const increment = target / 100;

        if (count < target) {
            count += increment;
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(update);
        } else {
            counter.innerText = target;
        }
    };

    update();
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});
const faders = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

faders.forEach(el => fadeObserver.observe(el));
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".freelance-card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        const filter = btn.dataset.filter;

        cards.forEach(card => {

            if (filter === "all") {
                card.style.display = "block";
            } 
            else {
                card.style.display =
                    card.dataset.category === filter ? "block" : "none";
            }

        });

    });
});
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // champs
    const nom = document.getElementById("nom");
    const prenom = document.getElementById("prenom");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    // erreurs
    const errorNom = document.getElementById("errorNom");
    const errorPrenom = document.getElementById("errorPrenom");
    const errorEmail = document.getElementById("errorEmail");
    const errorMessage = document.getElementById("errorMessage");

    // reset erreurs
    errorNom.textContent = "";
    errorPrenom.textContent = "";
    errorEmail.textContent = "";
    errorMessage.textContent = "";

    // NOM
    if (nom.value.trim() === "") {
        errorNom.textContent = "Le nom est obligatoire";
        valid = false;
    }

    // PRENOM
    if (prenom.value.trim() === "") {
        errorPrenom.textContent = "Le prénom est obligatoire";
        valid = false;
    }

    // EMAIL regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.value)) {
        errorEmail.textContent = "Email invalide";
        valid = false;
    }

    // MESSAGE min 20 caractères
    if (message.value.trim().length < 20) {
        errorMessage.textContent = "Le message doit contenir au moins 20 caractères";
        valid = false;
    }

    // SUCCESS
    if (valid) {
        const success = document.createElement("div");
        success.className = "alert alert-success mt-3";
        success.textContent = "Message envoyé avec succès !";

        form.appendChild(success);
        form.reset();

        setTimeout(() => {
            success.remove();
        }, 3000);
    }
});
