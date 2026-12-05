import { loadPlaces } from "./data.mjs";

async function getPlaces() {
    try {
        const data = await loadPlaces();
        displayPlaces(data);
    } catch (error) {
        console.error(error);
    }
}

getPlaces();

function displayPlaces(places) {
    const cards = document.querySelector("#featured-travels");

places.slice(0, 3).forEach((place) => {
    const card = document.createElement("div");
    const name = document.createElement("h3")
    const figure = document.createElement("figure")
    const image = document.createElement("img")
    const location = document.createElement("p")
    const description = document.createElement("p")
    const button = document.createElement("a");

    card.classList.add("travel-card");
    location.classList.add("location");

    name.textContent = place.name;

    image.setAttribute("src", place.image);
    image.setAttribute("alt", place.name);
    image.setAttribute("loading", "lazy");
    image.setAttribute("width", "300");
    image.setAttribute("height", "200");

    location.textContent = place.location;
    description.textContent = place.description;
    button.textContent = "Learn More";
    button.setAttribute("href", place.modal);
    button.classList.add("place-modal");

    figure.appendChild(image);
    card.appendChild(name);
    card.appendChild(figure);
    card.appendChild(location);
    card.appendChild(description);
    card.appendChild(button);
    cards.appendChild(card);
});

const placeModal = document.querySelectorAll(".place-modal");

placeModal.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        const modal = document.querySelector(button.getAttribute("href"));
        modal.showModal();
    });
});

const modals = document.querySelectorAll("dialog");

modals.forEach((modal) => {
    const closeButton = modal.querySelector(".close-button");
    closeButton.addEventListener("click", () => {
        modal.close();
    });
});
}