
// // COUNTDOWN TO JANUARY 1, 2027
// const newYear = new Date("2027-01-01T00:00:00+01:00").getTime();

// function updateCountdown() {

//     const now = Date.now();
//     const distance = newYear - now;

//     if (distance <= 0) {
//         document.querySelector(".countdown").innerHTML =
//             "<h2>🎉 HAPPY NEW YEAR 2027! 🎉</h2>";
//         return;
//     }

//     const days = Math.floor(distance / (1000 * 60 * 60 * 24));
//     const hours = Math.floor(
//         (distance % (1000 * 60 * 60 * 24)) /
//         (1000 * 60 * 60)
//     );

//     const minutes = Math.floor(
//         (distance % (1000 * 60 * 60)) / (1000 * 60)
//     );

//     const seconds = Math.floor(
//         (distance % (1000 * 60)) / 1000
//     );

//     document.getElementById("days").textContent = days;
//     document.getElementById("hours").textContent = hours;
//     document.getElementById("minutes").textContent = minutes;
//     document.getElementById("seconds").textContent = seconds;
// }

// updateCountdown();
// setInterval(updateCountdown, 1000);


// // GENERATE PERSONALIZED WISH
// let currentWish = "";

// function generateWish() {

//     const username = document.getElementById("username").value.trim();
//     const friend = document.getElementById("friend").value.trim();

//     if (!username || !friend) {
//         alert("Please enter both names.");
//         return;
//     }

//     currentWish =
//         `Happy New Year 2027, ${friend}! 🎉✨

// From ${username}.

// May this new year bring you unlimited happiness,
// success, good health, peace and countless blessings.

// May every dream you carry come closer to reality.

// Cheers to new beginnings and greater achievements!

// Welcome to 2027! ❤️`;

//     document.getElementById("result").textContent = currentWish;
// }


// // SHARE ON WHATSAPP
// function shareWish() {

//     if (!currentWish) {
//         alert("Please generate your wish first.");
//         return;
//     }

//     const whatsappURL =
//         "https://wa.me/?text=" + encodeURIComponent(currentWish);

//     window.open(whatsappURL, "_blank");
// }



// ========================================
// HELLO 2027
// Vanilla JavaScript
// ========================================


// ========================================
// 1. NEW YEAR COUNTDOWN
// ========================================

const newYearDate = new Date(
    "2027-01-01T00:00:00+01:00"
).getTime();

function updateCountdown() {

    const distance = newYearDate - Date.now();

    if (distance <= 0) {

        document.getElementById("countdown").innerHTML =
            "<h2>🎉 HAPPY NEW YEAR 2027! 🎉</h2>";

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


// ========================================
// 2. ELEMENTS
// ========================================

const greetingForm =
    document.getElementById("greetingForm");

const formStatus =
    document.getElementById("formStatus");

const generateBtn =
    document.getElementById("generateBtn");

const resultSection =
    document.getElementById("resultSection");

const formArea =
    document.getElementById("formArea");

const receivedSection =
    document.getElementById("receivedSection");

let currentGreeting = null;
let currentGreetingLink = "";


// ========================================
// 3. ENCODE GREETING FOR SHARING
// ========================================

function encodeGreeting(greeting) {

    const json = JSON.stringify(greeting);

    // Support names and messages containing emojis
    const bytes = new TextEncoder().encode(json);

    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=/g, "");
}


// ========================================
// 4. DECODE SHARED GREETING
// ========================================

function decodeGreeting(encoded) {

    const base64 = encoded
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const padded = base64.padEnd(
        Math.ceil(base64.length / 4) * 4,
        "="
    );

    const binary = atob(padded);

    const bytes = Uint8Array.from(
        binary,
        character => character.charCodeAt(0)
    );

    return JSON.parse(
        new TextDecoder().decode(bytes)
    );
}


// ========================================
// 5. GENERATE GREETING CARD
// ========================================

function displayGreeting(greeting, cardType = "created") {

    const isReceived = cardType === "received";

    const card = document.getElementById(
        isReceived ? "receivedCard" : "greetingCard"
    );

    const sender = document.getElementById(
        isReceived ? "receivedSender" : "cardSender"
    );

    const receiver = document.getElementById(
        isReceived ? "receivedReceiver" : "cardReceiver"
    );

    const message = document.getElementById(
        isReceived ? "receivedMessage" : "cardMessage"
    );

    sender.textContent = greeting.sender;
    receiver.textContent = greeting.receiver;
    message.textContent = greeting.message;

    card.classList.remove(
        "gold",
        "royal",
        "midnight"
    );

    const allowedThemes = [
        "gold",
        "royal",
        "midnight"
    ];

    const theme = allowedThemes.includes(greeting.theme)
        ? greeting.theme
        : "gold";

    card.classList.add(theme);
}


// ========================================
// 6. GENERATE A SHAREABLE GREETING
// ========================================

greetingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const sender = document
        .getElementById("senderName")
        .value.trim();

    const receiver = document
        .getElementById("receiverName")
        .value.trim();

    const message = document
        .getElementById("message")
        .value.trim();

    const theme = document
        .getElementById("cardTheme")
        .value;

    if (!sender || !receiver || !message) {

        formStatus.textContent =
            "Please complete all fields.";

        return;
    }

    if (
        sender.length > 50 ||
        receiver.length > 50 ||
        message.length > 500
    ) {

        formStatus.textContent =
            "Please check your message length.";

        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    try {

        currentGreeting = {
            sender,
            receiver,
            message,
            theme,
            year: 2027
        };

        // Display the card

        displayGreeting(currentGreeting);

        // Encode greeting into the URL fragment

        const encoded = encodeGreeting(
            currentGreeting
        );

        currentGreetingLink =
            window.location.origin +
            window.location.pathname +
            "#wish=" + encoded;

        resultSection.classList.remove("hidden");

        formStatus.textContent =
            "Your greeting card is ready! 🎉";

        resultSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {

        console.error(error);

        formStatus.textContent =
            "Something went wrong. Please try again.";

    } finally {

        generateBtn.disabled = false;

        generateBtn.textContent =
            "Generate My Greeting ✨";

    }

});


// ========================================
// 7. SHARE ON WHATSAPP
// ========================================

document.getElementById("shareBtn")
    .addEventListener("click", function() {

        if (!currentGreetingLink) return;

        const greeting = currentGreeting;

        const shareMessage = `
🎉 HAPPY NEW YEAR 2027! 🎉

${greeting.sender} has sent you a special New Year greeting, ${greeting.receiver}!

Open your personalized greeting card here:

${currentGreetingLink}

✨ A New Year. A New Beginning.
        `.trim();

        const whatsappURL =
            "https://wa.me/?text=" +
            encodeURIComponent(shareMessage);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });


// ========================================
// 8. COPY GREETING LINK
// ========================================

document.getElementById("copyBtn")
    .addEventListener("click", async function() {

        if (!currentGreetingLink) return;

        const button = this;

        try {

            await navigator.clipboard.writeText(
                currentGreetingLink
            );

            button.textContent = "Link Copied! ✓";

            setTimeout(() => {

                button.textContent =
                    "Copy Greeting Link";

            }, 2500);

        } catch (error) {

            // Fallback for browsers without clipboard access

            const temporaryInput =
                document.createElement("textarea");

            temporaryInput.value = currentGreetingLink;

            document.body.appendChild(temporaryInput);

            temporaryInput.select();

            document.execCommand("copy");

            temporaryInput.remove();

            button.textContent = "Link Copied! ✓";

        }

    });


// ========================================
// 9. DOWNLOAD GREETING CARD AS PNG
// ========================================

document.getElementById("downloadBtn")
    .addEventListener("click", async function() {

        if (!window.html2canvas) {

            alert("Card image generator could not load. Check your internet connection.");

            return;
        }

        const button = this;

        button.disabled = true;
        button.textContent = "Preparing your card...";

        try {

            const card =
                document.getElementById("greetingCard");

            const canvas = await html2canvas(card, {
                scale: 2,
                backgroundColor: null,
                useCORS: true
            });

            const downloadLink =
                document.createElement("a");

            downloadLink.download =
                "Hello-2027-Greeting.png";

            downloadLink.href =
                canvas.toDataURL("image/png");

            downloadLink.click();

        } catch (error) {

            console.error(error);

            alert("Unable to download the greeting card.");

        } finally {

            button.disabled = false;

            button.textContent =
                "↓ Download Greeting Card";

        }

    });


// ========================================
// 10. CREATE ANOTHER GREETING
// ========================================

document.getElementById("newBtn")
    .addEventListener("click", function() {

        greetingForm.reset();

        currentGreeting = null;
        currentGreetingLink = "";

        resultSection.classList.add("hidden");

        formStatus.textContent = "";

        formArea.scrollIntoView({
            behavior: "smooth"
        });

    });


// ========================================
// 11. READ SHARED GREETING FROM URL
// ========================================

function loadSharedGreeting() {

    const fragment = window.location.hash;

    if (!fragment.startsWith("#wish=")) {
        return;
    }

    try {

        const encoded = fragment.substring(6);

        if (!encoded || encoded.length > 5000) {
            throw new Error("Invalid greeting link.");
        }

        const greeting = decodeGreeting(encoded);

        // Validate shared data

        if (
            !greeting ||
            typeof greeting.sender !== "string" ||
            typeof greeting.receiver !== "string" ||
            typeof greeting.message !== "string" ||
            greeting.sender.length > 50 ||
            greeting.receiver.length > 50 ||
            greeting.message.length > 500 ||
            greeting.year !== 2027
        ) {

            throw new Error("Invalid greeting information.");

        }

        const themes = [
            "gold",
            "royal",
            "midnight"
        ];

        if (!themes.includes(greeting.theme)) {
            greeting.theme = "gold";
        }

        // Hide creation section

        document.getElementById("home")
            .classList.add("hidden");

        document.getElementById("create")
            .classList.add("hidden");

        document.getElementById("about")
            .classList.add("hidden");

        // Display received greeting

        displayGreeting(greeting, "received");

        receivedSection.classList.remove("hidden");

        document.title =
            "A New Year Wish For You | Hello 2027";

    } catch (error) {

        console.error(error);

        receivedSection.classList.remove("hidden");

        receivedSection.innerHTML = `
            <h2>Oops! Something went wrong.</h2>
            <p>This greeting link is invalid or incomplete.</p>
            <a href="${window.location.pathname}"
               class="primary-btn">
                Create Your Own Greeting
            </a>
        `;

    }

}


// ========================================
// 12. CREATE YOUR OWN GREETING FROM RECEIVED LINK
// ========================================

document.getElementById("createOwnBtn")
    .addEventListener("click", function() {

        window.location.hash = "";

        window.location.reload();

    });


// ========================================
// 13. INITIALIZE WEBSITE
// ========================================

loadSharedGreeting();
