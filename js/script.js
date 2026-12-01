
// ===============================
// SCREEN NAVIGATION
// ===============================

const screens = document.querySelectorAll(".screen");
const dots = document.querySelectorAll(".dot");

let currentScreen = 1;

function showScreen(screenNumber) {

    screens.forEach((screen, index) => {
        screen.classList.toggle(
            "active",
            index === screenNumber - 1
        );
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "active-dot",
            index === screenNumber - 1
        );
    });

    currentScreen = screenNumber;

    window.scrollTo(0, 0);

}


// ===============================
// SCREEN 1: COUNTDOWN
// ===============================

const openButton = document.getElementById("openButton");

openButton.addEventListener("click", function () {

    let count = 3;

    openButton.disabled = true;

    openButton.textContent = "Get ready... " + count;

    const countdown = setInterval(() => {

        count--;

        if (count > 0) {

            openButton.textContent = count + "... ❤️";

        } else {

            clearInterval(countdown);

            openButton.textContent = "HAPPY BIRTHDAY!";

            setTimeout(() => {

                showScreen(2);
                createConfetti();

            }, 600);

        }

    }, 1000);

});


// ===============================
// SCREEN 2: CONFETTI
// ===============================

function createConfetti() {

    const container = document.getElementById("confetti");

    container.innerHTML = "";

    for (let i = 0; i < 90; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        piece.style.animationDelay =
            Math.random() * 3 + "s";

        piece.style.background = [
            "#8c1646",
            "#e5a0b6",
            "#ffffff",
            "#f4c5d3",
            "#bd5279"
        ][Math.floor(Math.random() * 5)];

        container.appendChild(piece);

    }

}


// ===============================
// NEXT BUTTONS
// ===============================

document.querySelectorAll(".next-button").forEach(button => {

    button.addEventListener("click", function () {

        const nextScreen = Number(
            button.getAttribute("data-next")
        );

        showScreen(nextScreen);

    });

});


// ===============================
// SCREEN 3: NO BUTTON ESCAPES
// ===============================

const noButton = document.getElementById("noButton");

function moveNoButton() {

    const area = document.querySelector(".proposal-buttons");

    const maxX = Math.max(0, (area.clientWidth - noButton.offsetWidth) / 2 - 5);
    const maxY = 35;

    const x = (Math.random() * 2 - 1) * maxX;
    const y = (Math.random() * 2 - 1) * maxY;

    noButton.style.position = "relative";

    noButton.style.transform =
        `translate(${x}px, ${y}px)`;

}

noButton.addEventListener("pointerenter", moveNoButton);

noButton.addEventListener("touchstart", function(event) {

    event.preventDefault();
    moveNoButton();

}, { passive: false });

noButton.addEventListener("click", function(event) {

    event.preventDefault();
    moveNoButton();

});


// ===============================
// YES BUTTON
// ===============================

const yesButton = document.getElementById("yesButton");

yesButton.addEventListener("click", function() {

    showScreen(4);

    createConfetti();

});


// ===============================
// SCREEN 6: BIRTHDAY MUSIC
// ===============================

const birthdayAudio =
    document.getElementById("birthdayAudio");

const musicButton =
    document.getElementById("musicButton");

musicButton.addEventListener("click", async function() {

    try {

        if (birthdayAudio.paused) {

            await birthdayAudio.play();

            musicButton.textContent = "♫ Pause Birthday Song";

        } else {

            birthdayAudio.pause();

            musicButton.textContent = "♫ Play Birthday Song";

        }

    } catch (error) {
         alert("Please check that brdy.ogg is inside assets/audio/");

    }

});


// Reset music button when song finishes

birthdayAudio.addEventListener("ended", function() {

    musicButton.textContent = "♫ Play Birthday Song";

});


// ===============================
// BLOW OUT CANDLES
// ===============================

const blowButton =
    document.getElementById("blowButton");

const candles =
    document.getElementById("candles");

const wishMessage =
    document.getElementById("wishMessage");

blowButton.addEventListener("click", function() {
    candles.classList.add("blown");

    wishMessage.textContent = "Your wish is on its way! ❤️";

    blowButton.disabled = true;
    blowButton.textContent = "Candles Blown! ❤️";

    createConfetti();

    // Show the marriage surprise button
    document.getElementById("marriageStartBtn").style.display = "inline-flex";
});


// ===============================
// INITIAL SCREEN
// ===============================

showScreen(1);

// ===================================
// SEVEN INDIVIDUAL PHOTO MEMORIES
// ===================================


const memories = [
    {
        image: "assets/images/mashaheer/mash7.jpeg",
        title: "Your Beautiful Smile ❤️",
        message: "I don't know if you realise how beautiful you look even in the simplest moments. That smile of yours has a way of making my day better without even trying. I could look at you a thousand times and never get tired of it."
    },
    {
        image: "assets/images/mashaheer/mash8.jpeg",
        title: "My Handsome Boy ✨",
        message: "How can someone look this handsome without even trying? Sometimes I just look at your pictures and smile for no reason. You are my favourite distraction, my favourite notification and definitely my favourite person.no matter where life takes u i will be always there beside u to support and cheer u up"
    },
    {
        image: "assets/images/mashaheer/mash9.jpeg",
        title: "My Happiest Place 🌊",
        message: "If I could choose one place to be, it would be wherever you are. I don't need perfect places or perfect moments. Even the most ordinary day becomes special when I get to share it with you.i hope may allah make us good for eachother fidunya walakhira"
    },
    {
        image: "assets/images/mashaheer/mashpic.jpeg",
        title: "My Favourite View 💗",
        message: "I might tease you, annoy you and fight with you sometimes, but deep down, you mean more to me than words can explain. ur my strength ,my peace,and my persional secret  dairy No matter how many pictures I see, you will always be my favourite view. "
    },
    {
        image: "assets/images/mashaheer/mashpic1.jpeg",
        title: "Meri jaan 🥹",
        message: "Out of all the people I could have met in this world, I'm so glad I met you. You have become such a beautiful part of my life. I don't know what the future holds, but inshallah may  allah  make us eachothers naseeb."
    },
    {
        image: "assets/images/mashaheer/mashpic11.jpeg",
        title: "From Little You to My Favourite You 🧸",
        message: "Look at this little boy! soo cute "
    },
    {
        image: "assets/images/mashaheer/mashpic6.jpeg",
        title: "My Forever Favourite ❤️",
        message: "And here you are, my favourite human, turning 24! I hope this year brings you everything your heart wishes for. I want to see you happy, successful and smiling just like this. i No matter how old you get, you will always be my favourite boy. Happy 24th birthday, my love!"
    }
];


let memoryIndex = 0;

const memoryImage = document.getElementById("memoryImage");
const memoryTitle = document.getElementById("memoryTitle");
const memoryMessage = document.getElementById("memoryMessage");
const memoryCount = document.getElementById("memoryCount");
const memoryNext = document.getElementById("memoryNext");

function displayMemory(index) {

    const memory = memories[index];

    const memoryContainer =
        document.querySelector(".single-memory");

    memoryContainer.classList.remove("memory-enter");

    // Restart animation
    void memoryContainer.offsetWidth;

    memoryContainer.classList.add("memory-enter");

    memoryImage.src = memory.image;
    memoryImage.alt = memory.title;

    memoryTitle.textContent = memory.title;
    memoryMessage.textContent = memory.message;

    memoryCount.textContent =
        `MEMORY ${index + 1} OF ${memories.length}`;

    if (index === memories.length - 1) {

        memoryNext.textContent = "Final Surprise 🎂 →";

    } else {

        memoryNext.textContent = "Next Memory ❤️ →";

    }

}

memoryNext.addEventListener("click", function () {

    if (memoryIndex < memories.length - 1) {

        memoryIndex++;

        displayMemory(memoryIndex);

    } else {

        // After all seven photos, open final cake page

        memoryIndex = 0;

        showScreen(6);

    }

});

// Start from the first memory whenever Screen 5 opens

const originalShowScreen = showScreen;

showScreen = function(screenNumber) {

    originalShowScreen(screenNumber);

    if (screenNumber === 5) {

        memoryIndex = 0;

        displayMemory(memoryIndex);

    }

};

// OPEN MARRIAGE CERTIFICATE
function openMarriageCertificate() {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen7").classList.add("active");

    window.scrollTo(0, 0);
}


// GROOM SIGNS THE CERTIFICATE
function signCertificate() {

    const thumb = document.getElementById("groomThumb");

    // Prevent signing more than once
    if (thumb.classList.contains("signed")) return;

    thumb.classList.add("signed");
    thumb.innerHTML = "❤️";
    thumb.disabled = true;

    document.getElementById("signHint").textContent =
        "Signed with love! ❤️";

    document.getElementById("certificateStatus").textContent =
        "Both signatures complete! Officially a team forever! 💍";

    // Show final wedding screen
    setTimeout(() => {

        document.querySelectorAll(".screen").forEach(screen => {
            screen.classList.remove("active");
        });

        document.getElementById("screen8").classList.add("active");

        window.scrollTo(0, 0);

        startWeddingConfetti();

    }, 1800);
}


// WEDDING CONFETTI
function startWeddingConfetti() {

    const emojis = ["❤️", "💕", "💍", "✨", "🌸", "💗"];

    for (let i = 0; i < 65; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";
        piece.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.fontSize = (15 + Math.random() * 20) + "px";
        piece.style.animationDelay = Math.random() * 3 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 7500);
    }
}

function openLoveLetter() {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen9").classList.add("active");

    window.scrollTo(0, 0);
}

function openEnvelope() {
    const envelope = document.getElementById("envelopeWrapper");
    const letter = document.getElementById("loveLetter");

    if (letter.classList.contains("show-letter")) {
        return;
    }

    envelope.querySelector(".envelope-flap").style.transform =
        "rotateX(180deg)";

    setTimeout(() => {
        envelope.style.display = "none";
        letter.classList.add("show-letter");
    }, 700);
}



