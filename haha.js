
const imagecarrousel = document.querySelectorAll(".image-carrousel-slide");
const carrouseldots = document.querySelectorAll(".image-carrousel-dot");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;

function showImage(index) {

    if (imagecarrousel.length === 0) return;

    currentImage = (index + imagecarrousel.length) % imagecarrousel.length;

    imagecarrousel.forEach(function(slide, i) {
        slide.classList.toggle("active", i === currentImage);
    });

    carrouseldots.forEach(function(dot, i) {
        dot.classList.toggle("active", i === currentImage);
    });

}

if (nextImage) {
    nextImage.addEventListener("click", function() {
        showImage(currentImage + 1);
    });
}

if (previousImage) {
    previousImage.addEventListener("click", function() {
        showImage(currentImage - 1);
    });
}

carrouseldots.forEach(function(dot, i) {
    dot.addEventListener("click", function() {
        showImage(i);
    });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        const isExpanded = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isExpanded);

    });

    const links = document.querySelectorAll(".nav-links a");

    links.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();

    });

}
