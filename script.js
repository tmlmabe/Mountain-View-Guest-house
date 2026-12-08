
// MOUNTAIN VIEW GUESTHOUSE
// Booking system

const bookingForm = document.getElementById("bookingForm");

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

// Get today's date
const today = new Date();

const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

// Customers cannot book dates in the past
checkin.min = todayString;
checkout.min = todayString;

// Update checkout date when check-in changes
checkin.addEventListener("change", function() {

    checkout.min = checkin.value;

    if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = "";
    }

});

// Process booking enquiry
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const room = document.getElementById("roomType").value;
    const arrival = checkin.value;
    const departure = checkout.value;
    const guests = document.getElementById("guests").value;

    // Check dates
    if (departure <= arrival) {
        alert("Check-out must be after check-in.");
        return;
    }

    // Create booking message
    const message =
        "Hello Mountain View Guesthouse!" +
        "\nI would like to make a booking enquiry." +
        "\n\nName: " + name +
        "\nRoom: " + room +
        "\nCheck-in: " + arrival +
        "\nCheck-out: " + departure +
        "\nGuests: " + guests;

    // Guesthouse WhatsApp number
    const phone = "27600000000";

    // Create WhatsApp link
    const whatsappURL =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});
