
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// SCROLL ANIMATIONS

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// SET MINIMUM BOOKING DATE

const dateInput = document.getElementById("bookingDate");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const date = document.getElementById("bookingDate").value;
    const guests = document.getElementById("guests").value;

    if (!name || !email || !phone || !date || !guests) {
        formMessage.textContent = "Please fill in all details.";
        return;
    }

    if (date < localDate) {
        formMessage.textContent = "Please select a valid booking date.";
        return;
    }

    const booking = {
        name: name,
        email: email,
        phone: phone,
        date: date,
        guests: guests,
        submittedAt: new Date().toISOString()
    };

    try {
        const bookings = JSON.parse(
            localStorage.getItem("bastianBookings") || "[]"
        );

        bookings.push(booking);

        localStorage.setItem(
            "bastianBookings",
            JSON.stringify(bookings)
        );

        formMessage.style.color = "green";

        formMessage.textContent =
            "Thank you, " + name +
            "! Your booking request has been saved successfully.";

        bookingForm.reset();

    } catch (error) {

        formMessage.style.color = "red";

        formMessage.textContent =
            "Unable to save booking. Please try again.";

    }

});
