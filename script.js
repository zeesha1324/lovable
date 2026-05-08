// ================= FLOATING HEART EFFECT =================

document.addEventListener("mousemove", function (e) {

    let heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    heart.style.fontSize =
        Math.random() * 20 + 10 + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "9999";

    heart.style.transition = "all 0.8s ease";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform =
            `translateY(-40px) scale(1.5)`;

        heart.style.opacity = "0";

    }, 10);

    setTimeout(() => {

        heart.remove();

    }, 800);

});


// ================= BUTTONS =================

const enterBtn = document.querySelector(".enter-btn");

const yesBtn = document.querySelector(".yes-btn");

const yes2Btn = document.querySelector(".yes2-btn");


// ENTER BUTTON

enterBtn.addEventListener("click", () => {

    alert("Welcome to our cute little world 💖✨");

});


// YES BUTTON

yesBtn.addEventListener("click", () => {

    alert("YAYYYYY 🥺💖 You made me the happiest person ever!");

});


// SECOND YES BUTTON

yes2Btn.addEventListener("click", () => {

    alert("AWWWWWW 💕 I LOVE YOU SO MUCHHHH");

});


// ================= CARD HOVER GLOW =================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 0 40px rgba(255, 130, 200, 0.4)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow =
            "0 0 0 rgba(0,0,0,0)";

    });

});


// ================= BUTTON CLICK EFFECT =================

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {

    btn.addEventListener("mousedown", () => {

        btn.style.transform = "scale(0.95)";

    });

    btn.addEventListener("mouseup", () => {

        btn.style.transform = "scale(1)";

    });

});


// ================= FLOATING SPARKLES =================

setInterval(() => {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";

    sparkle.style.left =
        Math.random() * window.innerWidth + "px";

    sparkle.style.top =
        window.innerHeight + "px";

    sparkle.style.fontSize =
        Math.random() * 20 + 10 + "px";

    sparkle.style.pointerEvents = "none";

    sparkle.style.zIndex = "9999";

    sparkle.style.opacity = "0.7";

    sparkle.style.transition = "all 6s linear";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.style.transform =
            `translateY(-${window.innerHeight + 200}px)`;

        sparkle.style.opacity = "0";

    }, 50);

    setTimeout(() => {

        sparkle.remove();

    }, 6000);

}, 500);


// ================= RANDOM LOVE QUOTES =================

const quotes = [

    "You're my favorite person 💖",

    "Every moment with you feels magical ✨",

    "You make my world brighter 🌸",

    "Forever isn't enough with you 💕",

    "I fall for you more every day 🥺"

];

setInterval(() => {

    const randomQuote =
        quotes[Math.floor(Math.random() * quotes.length)];

    console.log(randomQuote);

}, 5000);


// ================= SMOOTH PAGE LOAD =================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity 1.5s ease";

        document.body.style.opacity = "1";

    }, 100);

});


// ================= FLOATING TITLE EFFECT =================

const title = document.querySelector(".section-title");

setInterval(() => {

    title.style.transform = "translateY(-5px)";

    setTimeout(() => {

        title.style.transform = "translateY(0px)";

    }, 1000);

}, 2000);


// ================= MUSIC BUTTON EFFECT =================

const songBtn = document.querySelector(".song-btn");

songBtn.addEventListener("click", () => {

    alert("🎵 Playing our favorite song 💕");

});


// ================= RANDOM BACKGROUND HEARTS =================

setInterval(() => {

    const bgHeart = document.createElement("div");

    bgHeart.innerHTML = "💗";

    bgHeart.style.position = "fixed";

    bgHeart.style.left =
        Math.random() * window.innerWidth + "px";

    bgHeart.style.top =
        window.innerHeight + "px";

    bgHeart.style.fontSize =
        Math.random() * 25 + 15 + "px";

    bgHeart.style.opacity = "0.25";

    bgHeart.style.pointerEvents = "none";

    bgHeart.style.zIndex = "-1";

    bgHeart.style.transition = "all 10s linear";

    document.body.appendChild(bgHeart);

    setTimeout(() => {

        bgHeart.style.transform =
            `translateY(-${window.innerHeight + 300}px)`;

        bgHeart.style.opacity = "0";

    }, 100);

    setTimeout(() => {

        bgHeart.remove();

    }, 10000);

}, 1500);

    
