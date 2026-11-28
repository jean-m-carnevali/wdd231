import {places} from "../data/places.mjs";

const cards = document.querySelector("#discover-cards");

places.forEach((place) => {
    const card = document.createElement("div");
    const name = document.createElement("h2")
    const figure = document.createElement("figure")
    const image = document.createElement("img")
    const address = document.createElement("address")
    const description = document.createElement("p")
    const button = document.createElement("button");

    name.textContent = place.name;

    image.setAttribute("src", `images/${place.image}`);
    image.setAttribute("alt", place.name);
    image.setAttribute("loading", "lazy");
    image.setAttribute("width", "300");
    image.setAttribute("height", "200");

    address.textContent = place.address;
    description.textContent = place.description;
    button.textContent = "Learn More";
    button.setAttribute("type", "button");

    figure.appendChild(image);
    card.appendChild(name);
    card.appendChild(figure);
    card.appendChild(address);
    card.appendChild(description);
    card.appendChild(button);
    cards.appendChild(card);
});

const message = document.querySelector("#message");
const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

const days = Math.floor((currentVisit - Number(lastVisit)) / 86400000);

if (lastVisit == null) {
    message.textContent = "Welcome! Let us know if you have any questions.";
} else if (days < 1) {
    message.textContent = "Back so soon! Awesome!";
} else if (days == 1) {
    message.textContent = "You last visited 1 day ago.";
} else {
    message.textContent = `You last visited ${days} days ago.`;
}

localStorage.setItem("lastVisit", currentVisit);