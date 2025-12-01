/* ===============================
   Tutor Bazar - FINAL index.js
   Fully Working – No Errors
================================*/

// Helpers
const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

// ⭐ Correct Google Apps Script URL (Web App URL only)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxQ4-QHBD3PAiSfP8k3hszZG3BEWzMY2v67jjsESn1LH1KUgcYFW3PriNCsaRQH5qKu/exec";


/* ===============================
   🚀 MOBILE MENU
================================*/
function setupHamburgers() {
    document.querySelectorAll('.mobile-menu').forEach(btn => {
        btn.addEventListener('click', () => {

            const nav = document.querySelector('nav ul');
            if (!nav) return;

            nav.classList.toggle('open');

            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!expanded));

            btn.classList.toggle('active');
        });
    });
}

// Close menu on link click
document.addEventListener('click', (e) => {
    if (e.target.matches('.nav-links a')) {
        document.querySelector('nav ul')?.classList.remove('open');
        $$('.mobile-menu').forEach(h => h.setAttribute('aria-expanded', 'false'));
    }
});


/* ===============================
   🚀 MORE DROPDOWN
================================*/
(function setupMoreDropdown() {
    const moreBtn = $('#moreDropBtn');
    const dropdown = $('#moreDropdown');

    if (!moreBtn || !dropdown) return;

    const parent = moreBtn.closest('.nav-dropdown');

    moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        parent.classList.toggle('open');

        const expanded = moreBtn.getAttribute('aria-expanded') === 'true';
        moreBtn.setAttribute('aria-expanded', String(!expanded));
    });

    document.addEventListener('click', () => parent.classList.remove('open'));
})();


/* ===============================
   🚀 SMOOTH SCROLL
================================*/
$$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = $(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


/* ===============================
   🚀 SEND TO GOOGLE SHEETS
================================*/
async function submitToGoogleSheet(data) {
    try {
        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        return { result: "success" };
    } catch (err) {
        return { result: "error", message: err.message };
    }
}


/* ===============================
   🚀 CONTACT FORM SUBMIT
================================*/
const contactForm = $('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateContactForm()) return;

        const btn = contactForm.querySelector('button[type="submit"]');
        const old = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        const data = {
            name: $('#name')?.value || "",
            phone: $('#phone')?.value || "",
            email: $('#email')?.value || "",
            interest: $('#interest')?.value || "",
            subject: $('#subject')?.value || "",
            message: $('#message')?.value || "",
            page: window.location.pathname
        };

        const result = await submitToGoogleSheet(data);

        if (result.result === "success") {
            alert("🎉 Form submitted successfully!");
            contactForm.reset();
        } else {
            alert("❌ Error submitting form. Please try again.");
        }

        btn.innerHTML = old;
        btn.disabled = false;
    });
}


/* ===============================
   🚀 VALIDATION
================================*/
function validateContactForm() {
    const phone = $('#phone');
    const email = $('#email');
    const interest = $('#interest');

    if (phone && !/^[6-9]\d{9}$/.test(phone.value)) {
        alert("Please enter a valid Indian phone number.");
        phone.focus();
        return false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        alert("Please enter a valid email.");
        email.focus();
        return false;
    }

    if (interest && !interest.value) {
        alert("Please select your interest.");
        interest.focus();
        return false;
    }

    return true;
}


/* ===============================
   🚀 PHONE INPUT MASK
================================*/
function setupPhoneMasks() {
    $$('input[type="tel"]').forEach(input => {
        input.addEventListener('input', e => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
        });
    });
}


/* ===============================
   🚀 AUTO YEAR UPDATE
================================*/
$$('#year,#year2,#year3,#year4').forEach(el => {
    el.textContent = new Date().getFullYear();
});


/* ===============================
   🚀 INIT
================================*/
document.addEventListener('DOMContentLoaded', () => {
    setupHamburgers();
    setupPhoneMasks();
});
