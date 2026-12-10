import { getFavorites, removeFavorite } from "./storage.js";
const favoriteContainer = document.getElementById("favoriteContainer");
const pagination = document.getElementById("favoritePagination");
let favorites = [];
let currentPage = 1;
const itemsPerPage = 4;
function displayFavorites() {
    favorites = getFavorites();
    currentPage = 1;
    showFavoritePage();
}
function showFavoritePage() {
    favoriteContainer.innerHTML = "";
    pagination.innerHTML = "";
    if (favorites.length === 0) {
        favoriteContainer.textContent = "No favourite holidays saved yet!";
        return;
    }
    const totalPages = Math.ceil(favorites.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    favorites.slice(start, end).forEach(data => {
        const card = document.createElement("div");
        card.className = "favorite-item";
        const headingCard = document.createElement("div");
        headingCard.className = "favorite-heading";
        const dateCard = document.createElement("div");
        dateCard.className = "favorite-date";
        const h3 = document.createElement("h3");
        h3.textContent = data.name;
        const p1 = document.createElement("p");
        p1.textContent = `${data.date}`;
        const p2 = document.createElement("p");
        p2.textContent = `- ${data.countryCode}`
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "✖";
        removeBtn.type = "button";
        removeBtn.setAttribute("aria-label", `Remove ${data.name} from favourites`);
        removeBtn.addEventListener("click", () => {
            removeFavorite(data.name, data.date);
            displayFavorites();
        });
        headingCard.append(h3, p2);
        dateCard.append(p1, removeBtn);
        card.append(headingCard, dateCard);
        favoriteContainer.appendChild(card);
    });
    createFavoritePagination(totalPages);
}

function createFavoritePagination(totalPages) {
    if (totalPages <= 1) return;
    const prev = document.createElement("button");
    prev.textContent = "Previous";
    prev.disabled = currentPage === 1;
    prev.onclick = () => {
        currentPage--;
        showFavoritePage();
    };
    pagination.appendChild(prev);
    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");
        button.textContent = i;
        button.className = currentPage === i ? "active" : "";
        button.onclick = () => {
            currentPage = i;
            showFavoritePage();
        };
        pagination.appendChild(button);
    }
    const next = document.createElement("button");
    next.textContent = "Next";
    next.disabled = currentPage === totalPages;
    next.onclick = () => {
        currentPage++;
        showFavoritePage();
    };
    pagination.appendChild(next);
}
displayFavorites();
