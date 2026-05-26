const button =
document.getElementById("loveBtn");

const message =
document.getElementById("message");

const thousandBtn =
document.getElementById("thousandBtn");

const letterBtn =
document.getElementById("letterBtn");

const letter =
document.getElementById("letter");

const typingText =
document.getElementById("typingText");

const loveCounter =
document.getElementById("loveCounter");

const randomMessage =
document.getElementById("randomMessage");

/* BOTÃO */

button.addEventListener("click", () => {

  message.style.display = "block";

  button.innerHTML =
  "Você é Especial ❤️";

});

/* CARTA */

letterBtn.addEventListener("click", () => {

  letter.style.display = "block";

});

/* 1000X */

thousandBtn.addEventListener("click", () => {

  let text = "";

  for (let i = 1; i <= 1000; i++) {

    text +=
    `Eu te amo ${i} ❤️<br>`;

  }

  randomMessage.innerHTML = text;

});

/* EFEITO DIGITANDO */

const text =
"Uma surpresa feita com muito carinho para você ❤️";

let index = 0;

function typeEffect() {

  if (index < text.length) {

    typingText.innerHTML +=
    text.charAt(index);

    index++;

    setTimeout(typeEffect, 80);

  }

}

typeEffect();

/* CONTADOR */

const startDate =
new Date("2025-01-17T00:00:00");

function updateCounter() {

  const now = new Date();

  const difference =
  now - startDate;

  const days =
  Math.floor(
  difference /
  (1000 * 60 * 60 * 24)
  );

  const hours =
  Math.floor(
  (difference /
  (1000 * 60 * 60)) % 24
  );

  const minutes =
  Math.floor(
  (difference /
  (1000 * 60)) % 60
  );

  const seconds =
  Math.floor(
  (difference / 1000) % 60
  );

  loveCounter.innerHTML =

  `${days} dias,
  ${hours}h,
  ${minutes}min
  e ${seconds}s ❤️`;

}

setInterval(updateCounter, 1000);

updateCounter();

/* CORAÇÕES */

function createHeart() {

  const heart =
  document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "❤️";

  heart.style.left =
  Math.random() * 100 + "vw";

  heart.style.animationDuration =
  Math.random() * 3 + 3 + "s";

  heart.style.fontSize =
  Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {

    heart.remove();

  }, 6000);

}

setInterval(createHeart, 300);

/* MENSAGENS */

const messages = [

  "Você é meu lugar favorito ❤️",

  "Te amar é a melhor parte dos meus dias 💕",

  "Sheidy, você é especial demais para mim 🌹",

  "Meu coração sorri quando penso em você 😹❤️",

  "Você é minha princesa 💖"

];

setInterval(() => {

  const random =
  Math.floor(
  Math.random() * messages.length
  );

  randomMessage.innerHTML =
  messages[random];

}, 5000);

/* TROCAR FOTO */

function changeImage(imageName) {

  const mainImage =
  document.getElementById("mainImage");

  mainImage.src = imageName;

}