```javascript
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
        menu.classList.toggle("show");
    });
}

const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "☀️ Good Morning! Welcome to Brew Haven Café";
    } else if (hour < 18) {
        greeting.textContent = "🌤️ Good Afternoon! Enjoy Your Favorite Coffee";
    } else {
        greeting.textContent = "🌙 Good Evening! Relax and Unwind at Brew Haven Café";
    }
}

const dateTime = document.getElementById("datetime");

function updateDateTime() {

    if (!dateTime) return;

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };

    dateTime.textContent = now.toLocaleString("en-PH", options);

}

updateDateTime();

setInterval(updateDateTime, 1000);

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^09\d{9}$/;

        if (name === "") {
            alert("Please enter your full name.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid Philippine mobile number (09XXXXXXXXX).");
            return;
        }

        if (message.length < 10) {
            alert("Your message should contain at least 10 characters.");
            return;
        }

        alert("Thank you! Your message has been sent successfully.");

        contactForm.reset();

    });

}
```
