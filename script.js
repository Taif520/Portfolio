// Start the scroll animations (AOS library). "once" plays each animation only the first time
AOS.init({ offset: 0, once: true });

// ===== Mobile menu =====
const dropdown = document.querySelector(".dropdown");

// Open the mobile menu
function hamburg() {
    dropdown.style.transform = "translateY(0px)";
}

// Close the mobile menu
function cancel() {
    dropdown.style.transform = "translateY(-500px)";
}

// Close the mobile menu automatically after clicking any link inside it
document.querySelectorAll(".dropdown a").forEach(function (link) {
    link.addEventListener("click", cancel);
});

// Let the menu icons work with the keyboard (Enter or Space)
document.querySelectorAll(".hamburg, .cancel").forEach(function (icon) {
    icon.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            icon.click();
        }
    });
});

// ===== Typewriter effect in the hero section =====
const words = ["Web Developer", "Software Engineer", "Problem Solver"];
const typedText = document.querySelector(".typewriter span");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;                                   // remove one letter
    } else {
        charIndex++;                                   // add one letter
    }
    typedText.textContent = currentWord.substring(0, charIndex);

    let delay = deleting ? 50 : 100;                   // deleting is faster than typing

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;                               // word finished: wait, then delete
        delay = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;                              // word deleted: move to next word
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
    }

    setTimeout(typeEffect, delay);
}
typeEffect();

// ===== Project details pop-up =====
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalTags = document.getElementById("modal-tags");
const modalDemo = document.getElementById("modal-demo");
const modalCode = document.getElementById("modal-code");

// Fill a button with its link, or turn it grey and unclickable when there is no link yet
function setLink(button, url) {
    if (url) {
        button.href = url;
        button.classList.remove("disabled");
    } else {
        button.removeAttribute("href");
        button.classList.add("disabled");
    }
}

function openModal(card) {
    modalTitle.textContent = card.querySelector("h4").textContent;           // project name
    modalBody.innerHTML = card.querySelector(".project-details").innerHTML;  // description + problem
    modalTags.innerHTML = card.querySelector(".tags").innerHTML;             // technology tags

    setLink(modalDemo, card.dataset.demo);                                   // Live demo button
    setLink(modalCode, card.dataset.code);                                   // Code button

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";                                 // stop the page behind from scrolling
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.querySelectorAll(".details-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        openModal(btn.closest(".project-card"));
    });
});

modal.querySelector(".modal-close").addEventListener("click", closeModal);

modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();                                    // click on the dark area outside the box
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
});
