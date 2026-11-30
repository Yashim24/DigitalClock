
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const ampmElement = document.getElementById("ampm");

const dayElement = document.getElementById("day");
const dateElement = document.getElementById("date");
const greetingElement = document.getElementById("greeting");

const format12 = document.getElementById("format12");
const format24 = document.getElementById("format24");

let is24Hour = false;

// Update clock
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    // Greeting
    if (hours < 12) {
        greetingElement.textContent = "Good Morning!";
    } else if (hours < 17) {
        greetingElement.textContent = "Good Afternoon!";
    } else {
        greetingElement.textContent = "Good Evening!";
    }

    // 12-hour format
    if (!is24Hour) {
        hours = hours % 12 || 12;
        ampmElement.textContent = ampm;
    } else {
        ampmElement.textContent = "";
    }

    // Add leading zeros
    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent =
        String(minutes).padStart(2, "0");

    secondsElement.textContent =
        String(seconds).padStart(2, "0");

    // Display day
    const days = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];

    dayElement.textContent = days[now.getDay()];

    // Display date
    const options = {
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    dateElement.textContent =
        now.toLocaleDateString("en-GB", options);
}

// Switch to 12-hour format
format12.addEventListener("click", () => {

    is24Hour = false;

    format12.classList.add("active");
    format24.classList.remove("active");

    updateClock();

});

// Switch to 24-hour format
format24.addEventListener("click", () => {

    is24Hour = true;

    format24.classList.add("active");
    format12.classList.remove("active");

    updateClock();

});

// Start clock
updateClock();

setInterval(updateClock, 1000);
