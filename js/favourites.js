import { getFavorites, removeFavorite } from "./storage.js";
const favoriteContainer = document.getElementById("favoriteContainer");
function displayFavorites() {
    favoriteContainer.innerHTML = "";
    const favorites = getFavorites();
    if (favorites.length === 0) {
        favoriteContainer.textContent = "No favourite holidays saved yet!";
        return;
    }
    favorites.forEach(data => {
        const item = document.createElement("div");
        item.className = "favorite-item";
        const name = document.createElement("h3");
        name.textContent = data.name;
        const date = document.createElement("p");
        date.textContent = `Date: ${data.date}`;
        const country = document.createElement("p");
        country.textContent = `Country: ${data.countryCode}`;
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => {
            removeFavorite(data.name, data.date);
            displayFavorites();
        });
        item.append(name, date, country, removeBtn);
        favoriteContainer.appendChild(item);
    });
}

displayFavorites();
