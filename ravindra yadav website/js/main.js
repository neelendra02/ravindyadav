
// ======================================
// RAVINDRA YADAV WEBSITE
// MAIN JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // Initialize icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // ==================================
    // LANGUAGE SWITCHER
    // ==================================

    const languageToggle = document.getElementById("languageToggle");
    let currentLanguage = "hi";

    function setLanguage(language) {
        currentLanguage = language;
        document.documentElement.lang = language === "hi" ? "hi" : "en";

        document.querySelectorAll("[data-en][data-hi]").forEach(function (element) {
            element.textContent = element.getAttribute("data-" + language);
        });

        document.querySelectorAll("[data-placeholder-en][data-placeholder-hi]").forEach(function (element) {
            element.placeholder = element.getAttribute("data-placeholder-" + language);
        });

        languageToggle.textContent = language === "hi" ? "English" : "हिन्दी";
        languageToggle.setAttribute("aria-label", language === "hi" ? "Switch to English" : "हिन्दी पर स्विच करें");
    }

    languageToggle.addEventListener("click", function () {
        setLanguage(currentLanguage === "hi" ? "en" : "hi");
    });

    // CLIENT WHATSAPP NUMBER
    // Country code 91 + mobile number
    const whatsappNumber = "919792111122";

    // ==================================
    // MOBILE NAVIGATION
    // ==================================

    const menuBtn = document.getElementById("menuBtn");
    const navigation = document.getElementById("navigation");

    menuBtn.addEventListener("click", function () {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuBtn.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        if (window.lucide) {
            lucide.createIcons();
        }
    });

    // Close menu after clicking navigation links

    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("open");

            menuBtn.innerHTML = '<i data-lucide="menu"></i>';

            menuBtn.setAttribute("aria-expanded", "false");

            if (window.lucide) {
                lucide.createIcons();
            }
        });

    });

    // ==================================
    // WHATSAPP FLOATING BUTTON
    // ==================================

    const whatsappButton =
        document.getElementById("whatsappButton");

    const initialMessage =
        "Namaste, mujhe aapse human rights se sambandhit jankari chahiye.";

    whatsappButton.href =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(initialMessage);

    // ==================================
    // CONTACT FORM
    // ==================================

    const contactForm =
        document.getElementById("contactForm");

    const formStatus =
        document.getElementById("formStatus");

    function getFormDetails() {
        if (!contactForm.reportValidity()) return null;

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!/^[0-9+\-\s()]{7,18}$/.test(phone)) {
            formStatus.textContent = "Please enter a valid phone number.";
            return null;
        }

        return { name, phone, email, message };
    }

    document.getElementById("sendWhatsApp").addEventListener("click", function () {
        const details = getFormDetails();
        if (!details) return;

        const whatsappMessage =
            "Namaste Ravindra Singh Yadav Ji,\n\n" +
            "I am contacting you through your website.\n\n" +
            "Name: " + details.name + "\n" +
            "Phone: " + details.phone + "\n" +
            "Email: " + (details.email || "Not provided") + "\n\n" +
            "Message:\n" + details.message;

        window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(whatsappMessage), "_blank", "noopener,noreferrer");
        formStatus.textContent = "WhatsApp opened. Please review and send your message.";
    });

    document.getElementById("sendEmail").addEventListener("click", function () {
        const details = getFormDetails();
        if (!details) return;

        const subject = encodeURIComponent("Website contact from " + details.name);
        const body = encodeURIComponent(
            "Name: " + details.name + "\n" +
            "Phone: " + details.phone + "\n" +
            "Email: " + (details.email || "Not provided") + "\n\n" +
            "Message:\n" + details.message
        );

        window.location.href = "mailto:ravindrasinghyadavjhansi@gmail.com?subject=" + subject + "&body=" + body;
        formStatus.textContent = "Email app opened. Please review and send your message.";
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
    });

    // ==================================
    // CURRENT YEAR
    // ==================================

    document.getElementById("year").textContent =
        new Date().getFullYear();

    // ==================================
    // GALLERY IMAGE PREVIEW
    // ==================================

    const galleryImages =
        document.querySelectorAll(".gallery img");

    galleryImages.forEach(function (image) {

        image.addEventListener("click", function () {

            const overlay = document.createElement("div");

            overlay.style.cssText = `
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,.92);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                padding: 20px;
                cursor: pointer;
            `;

            const preview = document.createElement("img");

            preview.src = image.src;

            preview.alt = image.alt;

            preview.style.cssText = `
                max-width: 95%;
                max-height: 90vh;
                object-fit: contain;
                border-radius: 8px;
            `;

            overlay.appendChild(preview);

            document.body.appendChild(overlay);

            document.body.style.overflow = "hidden";

            overlay.addEventListener("click", function () {

                overlay.remove();

                document.body.style.overflow = "";

            });

        });

    });

});
