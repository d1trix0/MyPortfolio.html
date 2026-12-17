const contactForm = document.querySelector(".contact-form");
const successAlert = document.getElementById("contact-success-alert");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    contactForm.classList.add("was-validated");
    if (!contactForm.checkValidity()) {
        return;
    }

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    successAlert.textContent = `Thanks for your message, ${name}! We will get back to you at ${email}.`;
    successAlert.classList.remove("d-none");

    contactForm.reset();
    contactForm.classList.remove("was-validated");
});

contactForm.addEventListener("input", function () {
    successAlert.classList.add("d-none");
});